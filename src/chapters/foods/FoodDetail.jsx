import { useNavigate, useParams } from "react-router";
import { Message } from "../humans/Message";
import { useState } from "react";
import { useEffect } from "react";
import { getFood } from "../api/FoodApi";
import { KakaoMap } from "./KakaoMap";
import { Reviews } from "../review/Reviews";
import axios from "axios";

export function FoodDetail() {
  const [food, setFood] = useState(null);
  const [msg, setMsg] = useState("불러오는 중입니다.");
  const navi = useNavigate();
  const { id } = useParams();
  const [content, setContent] = useState("");
  const [refresh, setRefresh] = useState(false);
  //console.log(id);

  useEffect(() => {
    getFood(id)
      .then((item) => {
        if (item) {
          setFood(item);
        } else {
          setMsg("존재하지 않는 식당이다.");
        }
      })
      .catch(() => {
        setMsg("맛집 정보를 불러오지 못했습니다.");
      });
  }, []);

  const createReview = () => {
    if (content.trim() === "") {
      alter("댓글 내용을 입력해주세요.");
      return;
    }
    axios
      .post(`http://localhost:8009/foods/${id}/reviews`, {
        reviewContent: content,
      })
      .then((res) => {
        //console.log(res);
        setContent("");
        setRefresh((refresh) => !refresh);
      });
  };

  if (food === null) {
    return (
      <>
        <Message msg={msg} />
        <p>
          <button onClick={() => navi(-1)}>목록으로</button>
        </p>
      </>
    );
  }

  return (
    <>
      <h1>{food.MAIN_TITLE}</h1>
      <p>{food.ITEMCNTNTS}</p>

      <img src={food.MAIN_IMG_NORMAL} alt={food.MAIN_TITLE} />
      <table>
        <tbody>
          <tr>
            <th>주소</th>
            <td>{food.ADDR1}</td>
          </tr>
          <tr>
            <th>전화번호</th>
            <td>{food.CNTCT_TEL}</td>
          </tr>
          <tr>
            <th>영업시간</th>
            <td>{food.USAGE_DAY_WEEK_AND_TIME}</td>
          </tr>
          <tr>
            <th>대표 메뉴</th>
            <td>{food.RPRSNTV_MENU}</td>
          </tr>
          {food.HOMEPAGE_URL && (
            <tr>
              <th>홈페이지</th>
              <td>
                <a href="{food.HOMEPAGE_URL" target="_blank">
                  food.HOMEPAGE_URL
                </a>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <h2>찾아가는 길</h2>
      <KakaoMap lat={food.LAT} lng={food.LNG} address={food.ADDR1} />

      <table>
        <tbody>
          <tr>
            <th>댓글</th>
            <td>
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></input>
            </td>
            <td>
              <button onClick={createReview}>작성</button>
            </td>
          </tr>
        </tbody>
      </table>

      <Reviews id={id} refresh={refresh} />

      <button onClick={() => navi(-1)}>목록으로</button>
    </>
  );
}
