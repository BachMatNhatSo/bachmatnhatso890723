
import React from 'react';
import { CharacterStats, CharacterStat, Skill } from '../../types';
import Button from '../ui/Button';

interface CharacterSheetProps {
    stats: CharacterStats;
    playerSkills: Skill[];
    onAcquireSkill: (statName: string) => void;
    isLoading: boolean;
    onRequestStatEdit: (statName: string, stat: CharacterStat) => void;
    onRequestStatDelete: (statName: string) => void;
}

const PencilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);

const StatItem: React.FC<{ 
    label: string; 
    stat: CharacterStat; 
    onAcquire?: () => void; 
    isLoading: boolean; 
    acquireButtonText?: string;
    onEdit: () => void;
    onDelete: () => void;
}> = ({ label, stat, onAcquire, isLoading, acquireButtonText, onEdit, onDelete }) => (
    <div className="grid grid-cols-12 gap-x-2 items-center py-2 px-3 odd:bg-white/5 min-h-[44px] group">
        <span className="col-span-5 text-sm font-semibold text-[#a08cb6]" title={label}>{label}</span>
        <div className="col-span-7 flex items-center justify-end text-right gap-x-2">
            <div className="flex items-center gap-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={onEdit} className="p-1 rounded-full text-cyan-400 hover:bg-cyan-400/20" aria-label={`Chỉnh sửa ${label}`}><PencilIcon /></button>
                <button onClick={onDelete} className="p-1 rounded-full text-red-500 hover:bg-red-500/20" aria-label={`Xóa ${label}`}><TrashIcon /></button>
            </div>
            <span className="text-base font-bold text-white break-words">{String(stat.value)}</span>
            {stat.duration && (
                <span className="text-xs font-mono text-cyan-400 whitespace-nowrap">({stat.duration} lượt)</span>
            )}
            {onAcquire && acquireButtonText && (
                <Button 
                    onClick={onAcquire}
                    disabled={isLoading}
                    className="!w-auto !py-0.5 !px-2 !text-xs flex-shrink-0"
                    variant="secondary"
                >
                    {acquireButtonText}
                </Button>
            )}
        </div>
    </div>
);

const CharacterSheet: React.FC<CharacterSheetProps> = ({ stats, playerSkills, onAcquireSkill, isLoading, onRequestStatEdit, onRequestStatDelete }) => {
    return (
        <div>
            <h2 className="text-xl font-bold text-center text-white p-4 border-b-2 border-[#3a2d47] flex-shrink-0" style={{textShadow: '0 0 5px rgba(224, 37, 133, 0.7)'}}>
                Thông Tin Nhân Vật
            </h2>
            <div className="p-2">
                <div className="space-y-1">
                    {Object.entries(stats).map(([key, stat]) => {
                        let isAcquirable = false;
                        let skillNameToAcquire = '';
                        let acquireButtonText: string | undefined = undefined;

                        // Case 1: Manually added, unexplored stat.
                        if (stat.value === 'Chưa khám phá') {
                            isAcquirable = true;
                            acquireButtonText = 'Yêu Cầu Lĩnh Ngộ';
                            skillNameToAcquire = key;
                        }
                        // Case 2: The stat is a stashed, unlearned manual ("Bí kíp").
                        else if (key.startsWith('Bí kíp:') && stat.value === 'Chưa học') {
                            isAcquirable = true;
                            acquireButtonText = 'Lĩnh Ngộ';
                            // This regex removes all "Bí kíp: " prefixes to get the base skill name
                            skillNameToAcquire = key.replace(/(Bí kíp:\s*)+/g, '');
                        } 
                        // Case 3: The stat is a potential base skill that can be learned for the first time (backward compatibility).
                        else {
                            const isBikip = key.startsWith('Bí kíp:');
                            const isPotentialBaseSkill = 
                                (key.includes('Chi Lực') || key.includes('Long Hồn Quả')) && 
                                !key.startsWith('Lĩnh ngộ:') && 
                                !isBikip;

                            if (isPotentialBaseSkill) {
                                // Check if any learned or stashed version of THIS base skill exists.
                                const hasExistingVersion = Object.keys(stats).some(sKey => 
                                    (sKey.startsWith('Lĩnh ngộ:') || sKey.startsWith('Bí kíp:')) && sKey.includes(key)
                                );

                                if (!hasExistingVersion) {
                                    isAcquirable = true;
                                    acquireButtonText = 'Lĩnh Ngộ';
                                    skillNameToAcquire = key;
                                }
                            }
                        }

                         return (
                            <StatItem 
                                key={key} 
                                label={key} 
                                stat={stat} 
                                onAcquire={isAcquirable ? () => onAcquireSkill(skillNameToAcquire) : undefined}
                                isLoading={isLoading}
                                acquireButtonText={acquireButtonText}
                                onEdit={() => onRequestStatEdit(key, stat)}
                                onDelete={() => onRequestStatDelete(key)}
                            />
                         );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CharacterSheet;
