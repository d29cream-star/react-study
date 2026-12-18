import axios from "axios";
import { useEffect, useState } from "react";

export function Reviews(props) {
  //consolo.log(props.id);
  const [reviews, setReviews] = useState([]);
  const id = props.id;
  useEffect(() => {
    axios.get(`http://localhost:8009/foods/${id}/reviews`).then((result) => {
      //console.log(result);
      setReviews([...result.data]);
    });
  }, [id, props.refresh]);

  return (
    <>
      <table>
        <tbody>
          {reviews.length > 0 ? (
            reviews.map((r) => (
              <tr key={r.reviewNo}>
                <th>No. {r.reviewNo}</th>
                <td>{r.reviewContent}</td>
                <td>{r.createDate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <th colSpan="3">아직 댓글이 존재하지 않습니다.</th>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
