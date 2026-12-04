import pic1 from "../../Assets/DhakaleDhani.jpg";
import pic2 from '../Ass2/hambiraoMohitepic.webp'
import pic3 from '../Ass2/NetojiPalkar.jpg'
import pic4 from '../Ass2/PratapRaoGujar.jpg'
import pic5 from '../Ass2/TukadojiChorge.jpg'
import pic6 from '../Ass2/Manakoji.jpg'
import '../Ass2/CardWithObj.css'
function CardWithobj() {
  let arr = [
    {
      Mname: "Chatrapati Sambhaji Maharaj",
      uname: <img src={pic1} height={300} width={350}></img>,
      time:<p>(इ.स. १६५७–१६८९)</p>,
      Click:<a href="https://www.youtube.com/watch?v=77vRyWNqZjM">Click</a>,
    },
    {
      Mname: "Senapati HambirRao Mohite",
      uname: <img src={pic2} height={300} width={350}></img>,
      time:<p>(इ.स. १६७४–१६८७)</p>,
      Click: <a href="https://www.youtube.com/watch?v=xlWtUERSpJE">Click</a>,
    },
    {
      Mname: "Senapati NetojiRao Palkar",
      uname: <img src={pic3} height={300} width={350}></img>,
      time:<p>(इ.स. १६५७–१६६६) </p>,
      Click: <a href="https://www.youtube.com/watch?v=z-9r8ezvaN0">Click</a>,
    },
    {
      Mname: "Senapati PratapRao Gujar",
      uname: <img src={pic4} height={300} width={350}></img>,
      time:<p>(इ.स. १६६६–१६७४)</p>,
      Click: <a href="https://www.youtube.com/watch?v=fQgiwQhG-Sg">Click</a>,
    },
    {
      Mname: "Senapati Manakoji Dahatonde",
      uname: <img src={pic6} height={300} width={350}></img>,
      time:<p>(इ.स. १६५०–१६५७)</p>,
      Click: <a href="https://www.youtube.com/watch?v=4q686FcP9PA">Click</a>,
    },
      {
      Mname: "Chatrapati Sambhaji Maharaj",
      uname: <img src={pic1} height={300} width={350}></img>,
      time:<p>(इ.स. १६५७–१६८९)</p>,
      Click:<a href="https://www.youtube.com/watch?v=77vRyWNqZjM">Click</a>,
    }
  ];
  return (
    <>

      {arr.map((val) => (
        <div className="objdiv">
          <h2>{val.Mname}</h2>
          <p>{val.uname}</p>
          <p>{val.time}</p>
          <button>{val.Click}</button>
        </div>
      ))}
    </>
  );
}

export default CardWithobj;
