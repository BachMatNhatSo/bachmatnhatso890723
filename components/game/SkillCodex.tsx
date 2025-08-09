
import React, { useState } from 'react';
import { Skill } from '../../types';
import Button from '../ui/Button';

interface SkillCodexProps {
    skills: Skill[];
    onUseSkill: (skill: Skill, abilityName: string) => void;
}


const SkillEntry: React.FC<{ skill: Skill; onUseSkill: (abilityName: string) => void }> = ({ skill, onUseSkill }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-black/20 rounded-lg border border-[#3a2d47]/50 overflow-hidden">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex justify-between items-center p-3 text-left hover:bg-white/10 transition-colors duration-200"
            >
                <span className="font-bold text-lg text-white">{skill.name}</span>
                 <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 text-[#a08cb6] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
            {isExpanded && (
                <div className="px-3 pb-3 border-t border-[#3a2d47] animate-fade-in-fast">
                    <p className="text-sm text-[#a08cb6] italic my-2">{skill.description}</p>
                    <div className="space-y-3">
                    {skill.abilities.map(ability => (
                        <div key={ability.name} className="p-3 bg-black/20 rounded-md border border-transparent hover:border-[#e02585]/50 transition-colors">
                             <div className="flex justify-between items-center">
                                <h4 className="font-semibold text-base text-[#e02585]">{ability.name}</h4>
                                 <Button 
                                    onClick={() => onUseSkill(ability.name)}
                                    className="!w-auto !py-1 !px-3 !text-xs"
                                >
                                    Sử dụng
                                </Button>
                            </div>
                            <p className="text-sm text-gray-300 mt-1">{ability.description}</p>
                        </div>
                    ))}
                    </div>
                </div>
            )}
        </div>
    );
};


const SkillCodex: React.FC<SkillCodexProps> = ({ skills, onUseSkill }) => {
    return (
        <div>
            <h2 className="text-xl font-bold text-center text-white p-4 border-b-2 border-[#3a2d47] flex-shrink-0" style={{ textShadow: '0 0 5px rgba(224, 37, 133, 0.7)' }}>
                Sổ Tay Kỹ Năng
            </h2>
            <div className="p-2">
                 {(!skills || skills.length === 0) ? (
                    <p className="text-center text-sm text-[#a08cb6] p-4">Nhân vật không có kỹ năng đặc biệt nào.</p>
                ) : (
                    <div className="space-y-2">
                        {skills.map((skill) => (
                            <SkillEntry 
                                key={skill.name} 
                                skill={skill} 
                                onUseSkill={(abilityName) => onUseSkill(skill, abilityName)}
                            />
                        ))}
                    </div>
                )}
            </div>
             <style>{`
                @keyframes fade-in-fast {
                    from { opacity: 0; transform: translateY(-5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-fast {
                    animation: fade-in-fast 0.3s ease-out forwards;
                }
             `}</style>
        </div>
    );
};

export default SkillCodex;
