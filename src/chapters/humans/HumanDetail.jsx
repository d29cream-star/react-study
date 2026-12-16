import axios from "axios";
import { useState } from "react";
import { getHuman } from "../api/humanApi";

export function HumanDetail() {
  const [humanNo, setHumanNo] = useState("");
  const [msg, setMsg] = useState("");
  const [human, setHuman] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    //form태그 기본이벤트 제거

    if (humanNo.trim() === "") {
      setMsg("조회할 회원번호를 입력해주세요.");
      //setMsg(null);
      return;
    }
    if (!/\d{1,}/.test(humanNo)) {
      setMsg("회원번호는 숫자만 입력해주세요.");
      //setMsg(null);
      setHumanNo("");
      return;
    }
    //axios
    getHuman(humanNo)
      //.get(`http://localhost:8009/humans/${humanNo}`)
      .then((res) => {
        // console.log(res);
        setHuman(res);
        // setHuman(res.data.data);
        setMsg("");
        setHuman("");
      })
      .catch((err) => {
        setHuman(null);
        //console.error(err.response.data.message);
        setMsg(err.response.data.message);
      });
  };

  return (
    <>
      <h2>상세조회</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="no">회원번호</label>
        <input
          type="text"
          id="no"
          onChange={(e) => setHumanNo(e.target.value)}
          value={humanNo}
        />
        <p>
          <button>조회하기</button>
        </p>
      </form>

      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}

      {human && (
        <article>
          <h3>{human.humanName}</h3>
          <p>
            회원 번호 {human.humanNo}번 <br />
            나이 {human.humanAge}세
          </p>
        </article>
      )}
    </>
  );
}
