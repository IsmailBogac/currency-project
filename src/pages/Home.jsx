import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="container my-5">
        <div className=" table-wrapper   rounded w-75 h-100 d-flex flex-column">
          <center>
            <h3 className="my-3">
              {" "}
              <span className="text-warning"> Altın</span> Fiyatları
            </h3>
          </center>
          <div className="TableWrapper">
            <table className="Table w-75 rounded">
              <thead>
                <tr>
                  <th></th>
                  <th>Alış</th>
                  <th>Satış</th>
                  <th className="text-succcess">Fark</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Has Altın</th>
                  <td>5.650,22</td>
                  <td>5.700,05</td>
                  <td className="text-success">%2.65</td>
                </tr>

                <tr>
                  <th>Dolar</th>
                  <td>41.35</td>
                  <td>41.97</td>
                  <td className="text-danger">%0.62</td>
                </tr>

                <tr>
                  <th>Euro</th>
                  <td>49.74</td>
                  <td>48.66</td>
                  <td className="text-success">%0.08</td>
                </tr>
                <tr>
                  <th>Sterlin</th>
                  <td>54.94</td>
                  <td>55.31</td>
                  <td className="text-danger">%0.37</td>
                </tr>
                <tr>
                  <th>Gümüş</th>
                  <td>66.21</td>
                  <td>69.92</td>
                  <td className="text-danger">%3.71</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="calculator bg-light w-50 my-5">
          <div className="container p-5">
            <h4 className="calculator-title">Altın Çevirici (Bilgi içindir)</h4>
            <input type="number" className="number" />
            <select name="" id="" className="currency-select">
              <option value="">
                <span>Para Birimi Seç...</span>
              </option>
              <option value="">Altın</option>
              <option value="">Dolar</option>
              <option value="">Euro</option>
              <option value="">Sterlin</option>
              <option value="">Gümüş</option>
            </select>
            <div className="result ">
              <h5>Alış Fiyatı : -</h5>
              <h5>Satış Fiyatı : -</h5>
            </div>
          </div>
        </div>
        <div className="news my-5">
          <center>
            <h3 className="my-5">Haberler</h3>
          </center>

          <div className="row">
            <div className="container d-flex justify-content-between">
              <div className="col-md-6">
                <div className="news-header bg-light">
                  <div className="header-items">
                    <h2>Ekonomi & Haberler</h2>
                    <h5 className="my-3 text-secondary">
                      Haberler ve Ekonomi dünyasındaki gelişmelerden haberdar
                      <br />olabilmek için bizi takip etmeye devam edin
                    </h5>
                    <button
                      className="btn btn-outline-warning my-3 px-3"
                      onClick={() => navigate("/news")}
                    >
                      Haberler
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="news-img">
                  <img src="./public/images/image-news.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="markets">
        <div className="blur-layer">
          <img src="./public/images/background-bg.jpg" alt="" />
        </div>

        <div className="container markets-nav">
          <div className="row ">
            <div className="col-md-6 ">
              <img
                src="./public/images/chart.png"
                style={{ width: "100px" }}
                alt=""
              />
              <h1>Anlık Kur</h1>
              <h3>Geniş Takip Ekranı</h3>
              <h4 className="my-5">
                Döviz ve Altın piyasalarındaki tüm gelişmeleri tek bir ekrandan
                takip edin{" "}
              </h4>
              <button
                className="btn btn-outline-warning px-4"
                onClick={() => navigate("/markets")}
              >
                Piyasalar
              </button>
            </div>
            <div className="col-md-6 ">
              <img
                src="/public/images/mockup.png"
                alt=""
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
