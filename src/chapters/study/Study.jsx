export function Study() {
  const handleReq = () => {
    fetch("http://localhost:8009/study")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  };

  return (
    <>
      <h1>스프링 서버로 요청 보내기</h1>

      <button onClick={handleReq}>시작</button>
    </>
  );
}
