import { useState } from "react";
import { updateHuman } from "../api/humanApi";
import { Message } from "./Message";

export function HumanUpdate() {
  const [humanNo, setHumanNo] = useState("");
  const [humanName, setHumanName] = useState("");
  const [humanAge, setHumanAge] = useState("");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const human = {
    humanNo: humanNo,
    humanName: humanName,
    humanAge: humanAge,
  };

  updateHuman(human)
    .then((res) => {
      setMsg("회원수정에 성공했습니다.");
      setHumanNo("");
      setHumanName("");
      setHumanAge("");
      setErrors([]);
    })
    .catch((err) => {
      console.error(err.response.data);
      setMsg(err.response.data.message);
    });

  return (
    <>
      <h2>수정</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="no">회원번호</label>
        <input onChange={(e) => setHumanNo(e.target.value)} />
        <label htmlFor="name">이름</label>
        <input onChange={(e) => setHumanName(e.target.value)} />
        <label htmlFor="age"> 나이</label>
        <input onChange={(e) => setHumanAge(e.target.value)} />
        <p>
          <button>수정</button>
        </p>
      </form>
      <Message msg={msg} />
    </>
  );
}
