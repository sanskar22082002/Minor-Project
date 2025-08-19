import { useAuth1 } from "../context/AuthProvider1";
import { useAuth } from "../context/AuthProvider";
import React from "react";
import { ArrowLongRightIcon } from "@heroicons/react/20/solid";
import toast from "react-hot-toast";

const services = [
  {
    step: "01",
    name: "Summarization",
    imageUrl:
      "https://res.cloudinary.com/dqsd7cbfg/image/upload/v1741433287/Summary_nevryw.jpg",
    description: "We use AI Model to Summarize the legal documents.",
    serve: "Summarize",
    url: "/adminHome#summarization",
  },
  {
    step: "02",
    name: "Classification",
    imageUrl:
      "https://res.cloudinary.com/dqsd7cbfg/image/upload/v1741433287/classifiy_fmeisr.jpg",
    description:
      "We use ML model to classify the document depending on the case type.",
    serve: "Classify",
    url: "/adminHome#classification",
  },
  {
    step: "03",
    name: "Q&A Chatbot",
    imageUrl:
      "https://res.cloudinary.com/dqsd7cbfg/image/upload/v1741433284/RAG_feryl7.jpg",
    description: "AI-powered chatbot for Question Answering.",
    serve: "Q&A Chatbot",
    url: "/adminHome#qa",
  },
];

const Service = () => {
  const [authAdmin] = useAuth1();
  const [authUser] = useAuth();

  const handleNavigation = (service) => {
    if (authUser) {
      // If a user is logged in, show a toast asking to log in as Admin
      toast.error("Login as Admin!");
    } else if (authAdmin) {
      // If an admin is logged in, navigate to the service URL
      window.location.href = service.url;
    } else {
      // If no one is logged in, show login modal
      document.getElementById("Login2").showModal();
    }
  };
  

  return (
    <>
      <hr className="my-20" />
      <section className="mx-auto">
        <div className="mx-auto flex justify-center px-4 py-16 sm:py-24 lg:max-w-7xl">
          <div className="flex flex-col gap-12 sm:gap-16">
            <div className="mx-auto grid gap-12 space-y-10 md:space-y-0 sm:gap-16 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="group h-96 w-96 [perspective:1000px] mb-[50px]"
                >
                  <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* Front Face */}
                    <div className="absolute inset-0 h-full w-full rounded-xl [backface-visibility:hidden]">
                      {service.imageUrl && (
                        <img
                          className="object-cover cursor-pointer object-left h-full w-full rounded-xl"
                          src={service.imageUrl}
                          alt={service.name}
                          width={320}
                          height={320}
                        />
                      )}
                      <p className="md:my-6 text-2xl text-center">
                        {service.name}
                      </p>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                      <div className="flex min-h-full flex-col items-center justify-center">
                        <h2 className="text-2xl font-bold mb-4">
                          {service.name}
                        </h2>
                        <p className="text-lg text-pretty text-center mb-4">
                          {service.description}
                        </p>
                        <button
                          onClick={() => handleNavigation(service)}
                          className="my-2 bg-yellow-800 hover:bg-yellow-700 text-white font-bold py-2 px-4 w-auto rounded-full inline-flex items-center"
                        >
                          <span>{service.serve}</span>
                          <ArrowLongRightIcon className="h-6 w-6 ml-2" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};


export default Service;