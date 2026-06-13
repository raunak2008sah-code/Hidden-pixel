interface MessageInputProps {
  value: string;
  byteCount: number;
  onChange: (value: string) => void;
}

export function MessageInput({ value, byteCount, onChange }: MessageInputProps) {
  return (
    <label className="block">
      <span className="form-label">Message</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field min-h-36 resize-y"
        placeholder="Private message"
        aria-describedby="message-counts"
      />
      <span id="message-counts" className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
        <span>{value.length} characters</span>
        <span>{byteCount} bytes</span>
      </span>
    </label>
  );
}
