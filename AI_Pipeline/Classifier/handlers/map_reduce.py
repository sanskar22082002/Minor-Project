import os
import json
import nltk
import tiktoken
import concurrent.futures
from langchain_core.prompts import PromptTemplate
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, END
from langchain.schema import Document
from pydantic import BaseModel
from langchain_core.output_parsers import StrOutputParser
from langchain.text_splitter import RecursiveCharacterTextSplitter
from nltk.tokenize import sent_tokenize
from core.prompts.prompts import SUMMARIZER_PROMPT_FINAL
import threading

nltk.download('punkt')


# Define the LangGraph state
class SummaryState(BaseModel):
    context: str
    summaries: list


class MapReduce:
    
    def __init__(self, MAX_TOKEN_LIMIT, OVERLAPPING_COUNT, OUTPUT_LIMIT_I, OUTPUT_LIMIT_F):
        self.MAX_TOKEN_LIMIT = MAX_TOKEN_LIMIT
        self.OVERLAPPING_COUNT = OVERLAPPING_COUNT
        self.OUTPUT_LIMIT_I = OUTPUT_LIMIT_I
        self.OUTPUT_LIMIT_F = OUTPUT_LIMIT_F

        # Create the LangGraph summarization pipeline
        self.workflow = StateGraph(SummaryState)
        self.workflow.add_node("map_phase", self.map_phase)
        self.workflow.add_node("reduce_phase", self.reduce_phase)

        # Define the flow
        self.workflow.set_entry_point("map_phase")
        self.workflow.add_edge("map_phase", "reduce_phase")
        self.workflow.add_edge("reduce_phase", END)

        # Compile the workflow
        self.app = self.workflow.compile()

        
        
    # Step 1: Mapping (Parallel Summarization) -------------------------------------------------------------------------------
    def map_phase(self, state: SummaryState):
        chunks = self.sentence_level_chunking(state.context)
        print(f"\n\n*** TOTAL CHUNKS: *** {len(chunks)}")
        summaries = []
        with concurrent.futures.ThreadPoolExecutor() as executor:
            futures = {executor.submit(self.summarize_chunk_intermediate, chunk): chunk for chunk in chunks}
#             futures = [executor.submit(self.summarize_chunk_intermediate, chunk) for chunk in chunks]
            for future in concurrent.futures.as_completed(futures):
                each_chunk = futures[future]
                each_summary, each_summary_thread = future.result()      
                print(f"One chunk is summarized..{each_summary_thread}")
                # printing summary for each of the chunk...
                # print(f"*** CHUNK ***\n{each_chunk}\n\n*** SUMMARY ***\n{each_summary}\n\n")
                # print(f"\n\n*** SUMMARY ***\n{each_summary}\n\n")            
                summaries.append(each_summary)
        
        return SummaryState(context=state.context, summaries=summaries)


    # Step 2: Reducing (Final Summarization) ----------------------------------------------------------------------------------
    def reduce_phase(self, state: SummaryState):
        final_context = " ".join(state.summaries)
        final_summary = self.summarize_chunk_final(final_context)
        return SummaryState(context=state.context, summaries=[final_summary])        
        

    def count_tokens(self, text):
        tokenizer = tiktoken.encoding_for_model('gpt-4o')
        return len(tokenizer.encode(text))


    def summarize_chunk_intermediate(self, context):
        
        thread_id = threading.get_ident()
        print(f"\n\n*** Running summarize intermediate on: {thread_id} ***")
        prompt_template = PromptTemplate(
            input_variables = ["context"],
            template = SUMMARIZER_PROMPT_FINAL
        )
        llm = ChatOpenAI(
            model = 'gpt-4o',
            openai_api_key = '',
            temperature = 0.001,
            max_tokens = OUTPUT_LIMIT_I
        )
        chain = prompt_template | llm | StrOutputParser()
        response = chain.invoke(input = {"context": context})
        return response, thread_id


    def summarize_chunk_final(self, context):

        prompt_template = PromptTemplate(
            input_variables = ["context"],
            template = SUMMARIZER_PROMPT_FINAL
        )
        llm = ChatOpenAI(
            model = 'gpt-4o',
            openai_api_key = '',
            temperature = 0.001,
            max_tokens = OUTPUT_LIMIT_F
        )
        chain = prompt_template | llm | StrOutputParser()
        response = chain.invoke(input = {"context": context})
        return response


    def sentence_level_chunking(self, text):
        """
        Splits text into overlapping sentence-based chunks.
        - max_token_limit: Max tokens per chunk.
        - overlapping_count: Number of overlapping sentences between chunks.
        - model: Tokenizer model for accurate token counting.
        """
        sentences = sent_tokenize(text)  # Split text into sentences
        chunks = []
        current_chunk = []
        current_token_count = 0

        for sentence in sentences:
            sentence_tokens = self.count_tokens(sentence)

            if current_token_count + sentence_tokens > self.MAX_TOKEN_LIMIT:
                if current_chunk:
                    chunks.append(" ".join(current_chunk))  # Save the chunk

                # Overlap last `overlapping_count` sentences for context
                current_chunk = current_chunk[-self.OVERLAPPING_COUNT:] if self.OVERLAPPING_COUNT else []
                current_token_count = self.count_tokens(" ".join(current_chunk))

            current_chunk.append(sentence)
            current_token_count += sentence_tokens

        if current_chunk:
            chunks.append(" ".join(current_chunk))

        print(f"Total Chunks Count: {len(chunks)}")
        for i, each_chunk in enumerate(chunks):
            print(f"Chunk: {i+1}, Token Count: {self.count_tokens(each_chunk)}")
            
        return chunks


    def map_reduce_summary(self, context):
        
        total_token = self.count_tokens(str(context))
        
        if total_token < self.MAX_TOKEN_LIMIT:
            
            print(f"\n\n**** TOTAL-TOKENS: {total_token} | MAP-REDUCE NOT USED ****\n\n")
            return self.summarize_chunk_final(context)
        
        
        print("\n\n**** TOTAL-TOKENS: {total_token} | MAP-REDUCE BEING USED ****\n\n")
        inputs = SummaryState(context=context, summaries=[])
        outputs = self.app.invoke(inputs)
        return outputs['summaries'][0]