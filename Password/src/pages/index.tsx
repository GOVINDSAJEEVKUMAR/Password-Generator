import { useState } from "react";
import toast from "react-hot-toast";
import { Copy, RefreshCw } from "lucide-react"; // <-- Lucide icons

export const AutoPassword = () => {
  const [length, setLength] = useState<number>(8);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowerCase] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState<string>("");

  const generatePassword = () => {
    let charset = "";
    if (uppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (number) charset += "0123456789";
    if (symbols) charset += "~!@#$%^&*()<>?/";

    let tempPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      tempPassword += charset[randomIndex];
    }

    setPassword(tempPassword);
  };

  const copyClipboard = () => {
    navigator.clipboard.writeText(password);
    toast.success("Password Copied");
  };

  return (
    <div
      className="flex w-screen h-screen items-center justify-center"
      style={{
        background: "linear-gradient(90deg, #FC466B 0%, #3F5EFB 100%)",
      }}
    >
      <div className="backdrop-blur-md bg-white/10 shadow-xl rounded-xl p-8 w-[380px] flex flex-col gap-4">
        <h2 className="text-white text-2xl font-bold text-center">
          Password Generator
        </h2>

        <div className="flex flex-col gap-2 text-white">
          <label className="font-semibold">Password Length</label>
          <input
            type="number"
            min={4}
            max={32}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full p-2 rounded bg-white/20 border border-white/30 text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 text-white text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowerCase(e.target.checked)}
            />
            Lowercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={number}
              onChange={(e) => setNumber(e.target.checked)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
            />
            Symbols
          </label>
        </div>

        <input
          type="text"
          value={password}
          placeholder="Generated Password"
          readOnly
          className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white outline-none placeholder-white/70"
        />

        <button
          onClick={generatePassword}
          className="w-full bg-white text-black font-semibold py-2 rounded-lg mt-2 flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} /> Generate Password
        </button>

        <button
          onClick={copyClipboard}
          className="w-full bg-black/80 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
        >
          <Copy size={20} /> Copy
        </button>
      </div>
    </div>
  );
};
