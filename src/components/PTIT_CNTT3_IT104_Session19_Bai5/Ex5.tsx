import React, { useState } from 'react';
export default function RandomQuote() {
  const quotes = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const index = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[index]);
  };

  return (
    <div >
      <h2 >Câu nói truyền cảm hứng hôm nay:</h2>
      <div >
        "{quote}"
      </div>
      <br />
      <button
        onClick={getRandomQuote}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
}