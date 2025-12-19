
import React from 'react';
import { MedicalTopic } from '../types';

interface TopicCardProps {
  topic: MedicalTopic;
  onClick: (topic: string) => void;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, onClick }) => {
  return (
    <button 
      onClick={() => onClick(`Can you explain ${topic.title} in simple terms?`)}
      className="group flex flex-col items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all text-center w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1rem)]"
    >
      <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-3 ${topic.color} group-hover:scale-110 transition-transform`}>
        <i className={`fas ${topic.icon} text-xl`}></i>
      </div>
      <h3 className="font-semibold text-slate-800 text-sm mb-1">{topic.title}</h3>
      <p className="text-xs text-slate-500 line-clamp-2">{topic.description}</p>
    </button>
  );
};

export default TopicCard;
