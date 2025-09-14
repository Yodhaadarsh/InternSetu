import React from "react";
import ApplyPage from "./Apply";
import Details from "./Details";
import FAQPage from "./Faq";
import FeedbackPage from "./Feedback";
import Contact from '../pages/Contact'

const Home = () => {
  return (
    <div>
      <Details />
      <div className="flex w-full justify-between px-10 bg-white items-center">
        
        <ApplyPage/>
        <FAQPage />
      </div>
      <FeedbackPage/>
           <Contact/>
    </div>
  );
};

export default Home;
