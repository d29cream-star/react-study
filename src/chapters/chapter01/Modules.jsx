import { Strong, Title } from "./Modules.styles";

export function WhatisReact() {
  return (
    <>
      <div>
        <h1 style={{ color: "forestGreen", fontSize: "44px" }}> 리액트란 </h1>
        <Title>스타일 제목</Title>
        <Strong>스타일이 들어간 스트롱</Strong>
        <br />
        <pre className="hello">
          UI(user Interface)를 구현하기 위한 JS 라이브러리
          <br />
          JS코드를 작성하고 코드의 단위를 component로 구분함
          <br />
          component들을 조합해서 복잡한 UI를 구성할 수 있음
          <br />
          SPA(Single Page Application)을 구현하기 위한 용도로 사용됨
          <br />
          <strong>화면을 예쁘게 만드는 것과 react는 전혀 연관이 없음</strong>
          <br />
          NPM(Node Package Manager)라는 패키지 매니저 + JSX(Babel문법)
          <br />
        </pre>
      </div>
      <hr />
    </>
  );
}
export function WhatisJsx() {
  return (
    <>
      <h2>jsx란 무엇인가</h2>
      <pre>
        JSX(JavaScript + XML) 자바스크립트 확장 문법
        <br />
        Reac.createElement('h1', null, 'Hello ')
        <br />
        <h1>Hello</h1>
        <br />
        JSX문법을 사용해서 JS 코드 내부에서 react의 element를 생성할 수 있음 +
        JS의 모든 기능도 이용 가능 + react의 공식 권장
        <br />
      </pre>
    </>
  );
}
export function WhatisReactElement() {
  return (
    <>
      <h3>ReactElement란 무엇인가?</h3>
      <pre>
        Component를 구성하는 요소 <br />
        화면에 만들어내고 싶은 요소를 작성해서 react가 브라우저에 렌더링 할수
        있도록 해줌 <br />
        특징 : 불변
        <br />
        react는 index.html안에 있는 아이디 속성값이 root인 div 요소 안에서 모든
        요소를 관리
        <br />
        main.jsx에서 root.render()를 호출해서 ReactElement를 전달
        <br />
      </pre>
    </>
  );
}
