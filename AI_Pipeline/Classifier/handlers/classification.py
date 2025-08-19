from prompts.prompts import CLASSIFIER_PROMPT
from langchain.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field


def classification(context):

    class OutputFormat(BaseModel):
        "class": list[str] = Field(description = "the list of categories into which the document has been classified")
        "reason": str = Field(description = "the valid reason behind classification into these categories (if classified) or why document cannot be classified under the given categories (if not classified)")
            
    parser = JsonOutputParser(pydantic_object=OutputFormat)
    
    prompt_template = PromptTemplate(
        input_variables = ["context"],
        template = CLASSIFIER_PROMPT,
        partial_variables = {"format_instructions": parser.get_format_instructions()},
    )
    llm = ChatOpenAI(
        model = 'gpt-4o',
        openai_api_key = '',
        temperature = 0.001,
        max_tokens = 4096
    )
    chain = prompt_template | llm | parser
    response = chain.invoke(input = {"context": context})
    return response