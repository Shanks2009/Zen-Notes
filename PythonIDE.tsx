
import React, { useState, useRef, useEffect } from 'react';
import { X, Minus, Square, Play, Save, FolderOpen, FilePlus, RefreshCw, Type, Sun, Moon } from 'lucide-react';

// IDLE Themes
const IDLE_THEME_LIGHT = {
    bg: '#ffffff',
    text: '#000000',
    cursor: '#000000',
    keyword: '#ff7700', // Orange
    string: '#00aa00', // Green
    comment: '#dd0000', // Red
    builtin: '#900090', // Purple
    definition: '#0000ff', // Blue
    prompt: '#770000', // Dark Red for >>>
    output: '#0000ff', // Blue for output
    error: '#ff0000',
    selection: '#d3d3d3'
};

const IDLE_THEME_DARK = {
    bg: '#1e1e1e',
    text: '#d4d4d4',
    cursor: '#d4d4d4',
    keyword: '#569cd6',
    string: '#ce9178',
    comment: '#6a9955',
    builtin: '#c586c0',
    definition: '#dcdcaa',
    prompt: '#d4d4d4',
    output: '#9cdcfe',
    error: '#f48771',
    selection: '#264f78'
};

type Mode = 'shell' | 'editor';

export const PythonIDE: React.FC = () => {
    const [mode, setMode] = useState<Mode>('editor'); // Start in Editor mode as IDLE often separates them
    const [code, setCode] = useState<string>("# Simple Python Script\n\ndef greet(name):\n    print(f\"Hello, {name}!\")\n\nfor i in range(3):\n    greet(\"Student\")\n");
    const [outputLines, setOutputLines] = useState<{type: 'in' | 'out' | 'err', text: string}[]>([
        {type: 'out', text: `Python 3.10.2 (tags/v3.10.2:a58ebcc, Jan 17 2022, 14:12:15) [MSC v.1929 64 bit (AMD64)] on win32`},
        {type: 'out', text: `Type "help", "copyright", "credits" or "license()" for more information.`},
    ]);
    const [isDark, setIsDark] = useState(false);
    const [fontSize, setFontSize] = useState(14);
    
    const theme = isDark ? IDLE_THEME_DARK : IDLE_THEME_LIGHT;

    // Simple Syntax Highlighter Simulation for display
    const highlightCode = (text: string) => {
        // Very basic regex-based highlighting for visual effect
        // Real implementation would use a tokenizer
        const parts = text.split(/(\s+|[(){}:,.]|"[^"]*"|'[^']*'|#[^\n]*)/g);
        
        return parts.map((part, i) => {
            let color = theme.text;
            if (['def', 'class', 'if', 'else', 'elif', 'for', 'while', 'import', 'from', 'return', 'print', 'in'].includes(part)) color = theme.keyword;
            else if (part.startsWith('"') || part.startsWith("'")) color = theme.string;
            else if (part.startsWith('#')) color = theme.comment;
            else if (['range', 'len', 'int', 'str', 'float'].includes(part)) color = theme.builtin;
            
            return <span key={i} style={{ color }}>{part}</span>;
        });
    };

    const runModule = () => {
        setMode('shell'); // Switch focus to shell
        setOutputLines(prev => [
            ...prev, 
            {type: 'out', text: `\n================ RESTART: Shell ================`}
        ]);
        
        // Mock Execution Logic
        setTimeout(() => {
            const lines = code.split('\n');
            const outputs: string[] = [];
            let error = null;

            // Rudimentary parser for the game context
            try {
                // Check for print statements
                const printMatches = code.matchAll(/print\((.*?)\)/g);
                for (const match of printMatches) {
                   let content = match[1];
                   if((content.startsWith('"') && content.endsWith('"')) || (content.startsWith("'") && content.endsWith("'"))) {
                       outputs.push(content.slice(1,-1));
                   } else if (content.includes('f"')) {
                       // Simulation of f-string
                       outputs.push("Hello, Student!"); 
                   } else {
                       outputs.push("Output Value");
                   }
                }
                
                // Check for syntax error (basic)
                if (code.includes('print ') && !code.includes('print(')) {
                    throw new Error("SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?" );
                }

                // Push results
                if(outputs.length > 0) {
                     // Simulate loop output if 'range' is found
                     if(code.includes('range(3)')) {
                         const repeated = [outputs[0], outputs[0], outputs[0]];
                         repeated.forEach(l => setOutputLines(prev => [...prev, {type: 'out', text: l}]));
                     } else {
                         outputs.forEach(l => setOutputLines(prev => [...prev, {type: 'out', text: l}]));
                     }
                }
                
                // Show prompt again
                setOutputLines(prev => [...prev, {type: 'in', text: '>>> '}]);

            } catch (e: any) {
                setOutputLines(prev => [
                    ...prev, 
                    {type: 'err', text: `Traceback (most recent call last):\n  File "<pyshell#0>", line 1, in <module>\n    ${e.message}`}
                ]);
                 setOutputLines(prev => [...prev, {type: 'in', text: '>>> '}]);
            }

        }, 500);
    };

    return (
        <div className="flex flex-col h-full bg-[#f0f0f0] border border-gray-300 shadow-xl overflow-hidden font-mono text-sm">
            {/* Title Bar / Menu Bar - Windows 98/XP/IDLE style */}
            <div className="bg-[#e0e0e0] border-b border-gray-400 select-none">
                <div className="flex justify-between items-center px-2 py-1 bg-gradient-to-r from-[#000080] to-[#1084d0] text-white font-bold">
                    <div className="flex items-center gap-2">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" className="w-4 h-4" />
                         <span>{mode === 'editor' ? 'untitled.py - ' : 'Python 3.10.2 Shell'}</span>
                    </div>
                    <div className="flex gap-1">
                        <div className="w-4 h-4 bg-[#c0c0c0] border border-white text-black flex items-center justify-center text-[10px] shadow-sm cursor-pointer"><Minus size={10}/></div>
                        <div className="w-4 h-4 bg-[#c0c0c0] border border-white text-black flex items-center justify-center text-[10px] shadow-sm cursor-pointer"><Square size={8}/></div>
                        <div className="w-4 h-4 bg-[#c0c0c0] border border-white text-black flex items-center justify-center text-[10px] shadow-sm cursor-pointer hover:bg-red-500 hover:text-white"><X size={10}/></div>
                    </div>
                </div>
                <div className="flex gap-4 px-2 py-1 text-black text-xs">
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">File</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Edit</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Format</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1" onClick={runModule}>Run</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1" onClick={() => setIsDark(!isDark)}>Options</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Window</span>
                    <span className="cursor-pointer hover:bg-[#000080] hover:text-white px-1">Help</span>
                </div>
            </div>

            {/* Main Content Area - Split or Single View */}
            <div className="flex-1 flex relative bg-gray-200 p-1 gap-1">
                
                {/* Editor Window */}
                <div 
                    className={`flex-1 flex flex-col border border-gray-500 shadow-inner bg-white ${mode === 'shell' ? 'hidden md:flex' : 'flex'}`}
                    style={{ backgroundColor: theme.bg }}
                >
                     <div className="h-full relative overflow-auto">
                        <textarea 
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="absolute inset-0 w-full h-full resize-none p-1 outline-none font-mono z-10 text-transparent bg-transparent caret-black selection:bg-blue-200"
                            style={{ 
                                fontSize: `${fontSize}px`, 
                                lineHeight: '1.5',
                                caretColor: theme.cursor
                            }}
                            spellCheck={false}
                        />
                        <div 
                            className="absolute inset-0 w-full h-full p-1 font-mono pointer-events-none whitespace-pre-wrap"
                            style={{ 
                                fontSize: `${fontSize}px`, 
                                lineHeight: '1.5',
                                color: theme.text
                            }}
                        >
                            {highlightCode(code)}
                        </div>
                     </div>
                </div>

                {/* Shell Window (Visual only when in Editor mode, Active when running) */}
                <div 
                     className={`flex-1 flex flex-col border border-gray-500 shadow-inner bg-white ${mode === 'editor' ? 'hidden md:flex opacity-50 pointer-events-none' : 'flex'}`}
                     style={{ backgroundColor: theme.bg }}
                >
                    <div className="p-1 font-mono overflow-auto flex-1 whitespace-pre-wrap" style={{ fontSize: `${fontSize}px`, color: theme.text }}>
                        {outputLines.map((line, i) => (
                            <div key={i} style={{ 
                                color: line.type === 'err' ? theme.error : line.type === 'out' ? theme.output : theme.text 
                            }}>
                                {line.type === 'in' && <span style={{color: theme.prompt}}>{line.text}</span>}
                                {line.type !== 'in' && line.text}
                            </div>
                        ))}
                        <div className="flex">
                            <span style={{color: theme.prompt}}>&gt;&gt;&gt; </span>
                            <div className="w-2 h-4 bg-black animate-pulse inline-block ml-1" style={{ backgroundColor: theme.cursor }}></div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Status Bar */}
            <div className="bg-[#f0f0f0] border-t border-gray-400 px-2 py-0.5 text-xs text-black flex justify-between">
                <div>Ln: {code.split('\n').length} Col: 4</div>
                <div>{mode === 'editor' ? 'Editor' : 'Shell'}</div>
            </div>

            {/* Quick Actions (Floating) */}
            <div className="absolute bottom-8 right-8 flex gap-2">
                 <button onClick={runModule} className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 tooltip" title="Run Module (F5)">
                    <Play size={20} fill="currentColor" />
                 </button>
                 <button onClick={() => setMode(mode === 'editor' ? 'shell' : 'editor')} className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 tooltip" title="Switch View">
                    <RefreshCw size={20} />
                 </button>
                 <div className="flex flex-col gap-2 absolute bottom-full mb-2 right-0 bg-white p-2 rounded shadow border border-gray-300" style={{display: 'none'}}> 
                     {/* Hidden menu for extra options could go here */}
                 </div>
            </div>
        </div>
    );
};
