
import React, { useState } from 'react';
import Button from '../ui/Button';
import { LustModeFlavor, NpcMindset } from '../../types';
import { CrownIcon, IntertwinedHeartsIcon, CollarIcon, MaskIcon, LightningIcon, IronWillIcon, TornMindIcon, PrimalInstinctIcon } from '../icons/LustIcons';

interface ChoiceBoxProps {
    choices: string[];
    onChoice: (choice: string) => void;
    isLoading: boolean;
    isLogicModeOn: boolean;
    onLogicModeChange: (isOn: boolean) => void;
    lustModeFlavor: LustModeFlavor | null;
    onLustModeFlavorChange: (flavor: LustModeFlavor | null) => void;
    npcMindset: NpcMindset;
    onNpcMindsetChange: (mindset: NpcMindset) => void;
    customAction: string;
    onCustomActionChange: (action: string) => void;
}

const LustCompassButton: React.FC<{
    onClick: () => void;
    title: string;
    children: React.ReactNode;
    className?: string;
    disabled: boolean;
}> = ({ onClick, title, children, className = '', disabled }) => (
    <button
        onClick={onClick}
        title={title}
        disabled={disabled}
        className={`absolute w-12 h-12 rounded-full bg-black/50 border-2 border-red-500/50 flex items-center justify-center text-red-300 hover:bg-red-500 hover:text-white hover:border-red-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-red-400 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
        {children}
    </button>
);

const NPC_MINDSET_CONFIG: Record<NpcMindset, { displayName: string; Icon: React.FC; description: string; color: string; borderColor: string; bgColor: string }> = {
    PRIMAL_INSTINCT: {
        displayName: "Bản Năng Nguyên Thủy",
        Icon: PrimalInstinctIcon,
        description: "Lý trí NPC sụp đổ rất nhanh trong các tình huống 18+ (Mặc định).",
        color: "text-red-400",
        borderColor: "border-red-500/50",
        bgColor: "bg-red-700/80"
    },
    TORN_MIND: {
        displayName: "Giằng Xé Nội Tâm",
        Icon: TornMindIcon,
        description: "Lý trí NPC giảm ở mức vừa phải, có sự đấu tranh nội tâm.",
        color: "text-purple-400",
        borderColor: "border-purple-500/50",
        bgColor: "bg-purple-700/80"
    },
    IRON_WILL: {
        displayName: "Lý Trí Sắt Đá",
        Icon: IronWillIcon,
        description: "Lý trí NPC cực kỳ vững chắc, giảm rất chậm và cần hành động thuyết phục.",
        color: "text-cyan-400",
        borderColor: "border-cyan-500/50",
        bgColor: "bg-cyan-700/80"
    },
};

const MINDSET_CYCLE: NpcMindset[] = ['PRIMAL_INSTINCT', 'TORN_MIND', 'IRON_WILL'];


const ChoiceBox: React.FC<ChoiceBoxProps> = ({
    choices,
    onChoice,
    isLoading,
    isLogicModeOn,
    onLogicModeChange,
    lustModeFlavor,
    onLustModeFlavorChange,
    npcMindset,
    onNpcMindsetChange,
    customAction,
    onCustomActionChange
}) => {
    const [isCompassVisible, setCompassVisible] = useState(false);

    const handleCustomAction = () => {
        if (!isLoading && customAction.trim()) {
            onChoice(customAction.trim());
        }
    };

    const handleLustButtonClick = () => {
        if (lustModeFlavor) {
            // If a mode is active, turn it off
            onLustModeFlavorChange(null);
            setCompassVisible(false);
        } else {
            // If no mode is active, toggle the compass
            setCompassVisible(!isCompassVisible);
        }
    };
    
    const selectFlavor = (flavor: LustModeFlavor) => {
        onLustModeFlavorChange(flavor);
        setCompassVisible(false);
    }
    
    const handleMindsetChange = () => {
        const currentIndex = MINDSET_CYCLE.indexOf(npcMindset);
        const nextIndex = (currentIndex + 1) % MINDSET_CYCLE.length;
        onNpcMindsetChange(MINDSET_CYCLE[nextIndex]);
    };

    const currentMindsetConfig = NPC_MINDSET_CONFIG[npcMindset];

    const FlavorIcon = () => {
        if (!lustModeFlavor) return <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>;
        switch (lustModeFlavor) {
            case 'DOMINATION': return <CrownIcon />;
            case 'HARMONY': return <IntertwinedHeartsIcon />;
            case 'SUBMISSION': return <CollarIcon />;
            case 'TEASING': return <MaskIcon />;
            case 'AI_FREESTYLE': return <LightningIcon />;
            default: return null;
        }
    }

    return (
        <div className="bg-[#1d1526]/80 rounded-2xl p-4 border border-solid border-[#633aab]/70 shadow-[0_0_20px_rgba(99,58,171,0.4)] transition-all duration-300">
            {isLoading && choices.length === 0 ? (
                 <p className="text-center text-lg text-[#a08cb6] animate-pulse">AI đang viết...</p>
            ) : (
                <div>
                    <div className="max-h-52 overflow-y-auto pr-2 choice-scroll">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {choices.map((choice, index) => (
                                <Button
                                    key={index}
                                    onClick={() => onChoice(choice)}
                                    disabled={isLoading}
                                    variant="choice"
                                >
                                    {choice}
                                </Button>
                            ))}
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-[#3a2d47]/50">
                        <div className="flex justify-between items-center mb-2 px-1">
                             <p className="text-sm text-[#a08cb6]">Hoặc, tự do hành động:</p>
                             <div className="flex items-center space-x-4">
                                {/* Moral Compass Button */}
                                 <button
                                    onClick={handleMindsetChange}
                                    disabled={isLoading}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 text-xs font-semibold border-2 disabled:opacity-50 disabled:cursor-not-allowed ${currentMindsetConfig.bgColor} ${currentMindsetConfig.borderColor} text-white`}
                                    title={currentMindsetConfig.description}
                                >
                                    <currentMindsetConfig.Icon />
                                    <span>{currentMindsetConfig.displayName}</span>
                                </button>
                                {/* Lust Mode Button & Compass */}
                                <div className="relative flex items-center justify-center w-24 h-12">
                                    {isCompassVisible && (
                                        <div className="absolute bottom-full mb-3 w-32 h-32 flex items-center justify-center animate-fade-in-fast">
                                            {/* Center */}
                                            <LustCompassButton onClick={() => selectFlavor('AI_FREESTYLE')} title="AI Tự Do Sáng Tạo" disabled={isLoading} className="transform scale-110 -translate-y-1"><LightningIcon /></LustCompassButton>
                                            {/* Top */}
                                            <LustCompassButton onClick={() => selectFlavor('DOMINATION')} title="Thống Trị" disabled={isLoading} className="transform -translate-y-12"><CrownIcon /></LustCompassButton>
                                            {/* Right */}
                                            <LustCompassButton onClick={() => selectFlavor('HARMONY')} title="Đồng Điệu" disabled={isLoading} className="transform translate-x-12"><IntertwinedHeartsIcon /></LustCompassButton>
                                            {/* Bottom */}
                                            <LustCompassButton onClick={() => selectFlavor('SUBMISSION')} title="Phục Tùng" disabled={isLoading} className="transform translate-y-12"><CollarIcon /></LustCompassButton>
                                            {/* Left */}
                                            <LustCompassButton onClick={() => selectFlavor('TEASING')} title="Trêu Ghẹo" disabled={isLoading} className="transform -translate-x-12"><MaskIcon /></LustCompassButton>
                                        </div>
                                    )}
                                    <button
                                        onClick={handleLustButtonClick}
                                        disabled={isLoading}
                                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 text-xs font-semibold border-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                                            lustModeFlavor
                                                ? 'bg-red-500/90 border-red-400 text-white animate-pulse'
                                                : 'bg-gray-700/80 border-gray-600 text-gray-300 hover:bg-red-500/20 hover:border-red-500/50'
                                        }`}
                                    >
                                        <FlavorIcon />
                                        Dục Vọng
                                    </button>
                                </div>
                                
                                {/* Strict Logic Toggle */}
                                <div className="flex items-center space-x-2">
                                    <span className={`text-xs font-semibold transition-colors ${isLogicModeOn ? 'text-cyan-400' : 'text-gray-500'}`}>Logic Nghiêm ngặt</span>
                                    <button
                                        type="button"
                                        className={`${
                                        isLogicModeOn ? 'bg-cyan-500' : 'bg-gray-600'
                                        } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-[#1d1526] disabled:opacity-50`}
                                        role="switch"
                                        aria-checked={isLogicModeOn}
                                        onClick={() => onLogicModeChange(!isLogicModeOn)}
                                        disabled={isLoading}
                                    >
                                        <span
                                        aria-hidden="true"
                                        className={`${
                                            isLogicModeOn ? 'translate-x-5' : 'translate-x-0'
                                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                                        />
                                    </button>
                                </div>
                             </div>
                        </div>
                        <div className="group relative flex items-center bg-[#120c18] rounded-lg border-2 border-[#3a2d47] transition-all duration-300 focus-within:border-[#e02585] focus-within:shadow-[0_0_12px_rgba(224,37,133,0.5)]">
                            <input
                                id="custom-action"
                                placeholder="Nhập hành động của bạn..."
                                value={customAction}
                                onChange={(e) => onCustomActionChange(e.target.value)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleCustomAction(); }}
                                disabled={isLoading}
                                className="flex-grow bg-transparent border-0 focus:ring-0 py-2.5 px-4 text-base w-full text-white placeholder:text-[#a08cb6]/50"
                            />
                            <Button
                                onClick={handleCustomAction}
                                disabled={isLoading || !customAction.trim()}
                                className="!w-auto flex-shrink-0 !py-1.5 !px-4 !text-sm !rounded-md mr-2"
                            >
                                Gửi
                            </Button>
                        </div>
                    </div>
                </div>
            )}
            <style>{`
                .choice-scroll::-webkit-scrollbar {
                    width: 6px;
                }
                .choice-scroll::-webkit-scrollbar-track {
                    background: rgba(0,0,0,0.1);
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb {
                    background-color: #633aab;
                    border-radius: 10px;
                }
                .choice-scroll::-webkit-scrollbar-thumb:hover {
                    background-color: #e02585;
                }
                @keyframes fade-in-fast {
                    from { opacity: 0; transform: translateY(10px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fade-in-fast {
                    animation: fade-in-fast 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ChoiceBox;