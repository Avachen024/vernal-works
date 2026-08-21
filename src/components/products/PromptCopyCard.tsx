import { useState } from 'react';

export default function PromptCopyCard({ prompt }: { prompt: string }) {
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setMessage('已复制，可粘贴到 ChatGPT 使用。');
    } catch {
      setMessage('复制失败，请手动复制下方提示词。');
    }
  };

  return (
    <section className="prompt-copy-card" aria-labelledby="prompt-copy-heading">
      <div className="prompt-copy-header">
        <div>
          <p>CHATGPT TEMPLATE</p>
          <h2 id="prompt-copy-heading">完整提示词</h2>
        </div>
        <button type="button" onClick={handleCopy}>复制提示词</button>
      </div>
      <p className="prompt-copy-intro">复制后粘贴到 ChatGPT，按“我的输入”补充产品与研究材料。</p>
      <pre className="prompt-copy-content"><code>{prompt}</code></pre>
      {message ? <p className="prompt-copy-message" role="status">{message}</p> : null}
    </section>
  );
}
