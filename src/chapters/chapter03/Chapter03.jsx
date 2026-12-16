import { useEffect, useState } from "react";

export function Chapter03() {
  const [count, setCount] = useState(0);
  //let count = 0;

  const onClickButton = () => {
    //   count = count + 1;
    setCount((count) => count + 1);
  };

  useEffect(() => {
    alert("안녕");
  }, [count]);

  const [text, setText] = useState("");
  const inputText = (e) => {
    setText(e.target.value);
  };
  return (
    <>
      <h1>매우 중요</h1>
      <hr />
      <h3>{count}</h3>
      <button onClick={onClickButton}>숫자 증가</button>
      <hr />
      <h2>사용자에게 값 입력받기</h2>
      <br />

      <input onChange={inputText} type="text" />
      <br />
      <span>사용자가 입력한 값:{text}</span>
    </>
  );
}
