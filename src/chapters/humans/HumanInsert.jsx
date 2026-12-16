import { useState } from "react";
import { createHuman } from "../api/humanApi";

export function HumanInsert() {
  const [humanNo, setHumanNo] = useState("");
  const [humanName, setHumanName] = useState("");
  const [humanAge, setHumanAge] = useState("");
  const [msg, setMsg] = useState("");

  const [errors, setErrors] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const human = {
      humanNo: humanNo,
      humanName: humanName,
      humanAge: humanAge,
    };
    createHuman(human)
      .then((res) => {
        console.log(res);
        setMsg("회원등록에 성공했습니다.");
        setHumanNo("");
        setHumanName("");
        setHumanAge("");
        setErrors([]);
      })
      .catch((err) => {
        console.error(err.response.data);
        setMsg(err.response.data.message);
        setErrors(Object.values(err.response.data.data));
      });
  };

  return (
    <>
      <h2>등록</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="no">회원번호</label>
        <input
          type="number"
          id="no"
          onChange={(e) => setHumanNo(e.target.value)}
        />
        <label htmlFor="">이름</label>
        <input
          type="text"
          id="name"
          onChange={(e) => setHumanName(e.target.value)}
        />
        <label htmlFor="">나이</label>
        <input
          type="number"
          id="age"
          onChange={(e) => setHumanAge(e.target.value)}
        />
        <p>
          <button>등록</button>
        </p>
      </form>

      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}
      {errors.length > 0 && (
        <ul>
          {errors.map((e) => (
            <li key={e}> {e}</li>
          ))}
        </ul>
      )}
    </>
  );
}
