import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
        );
        setCollections(data);
      } catch (error) {
        console.error("Error fetching collections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections()
  }, []);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    mode: "snap",
    initial: 0,

    slides: {
      perView: 4,
      spacing: 16,
    },

    defaultAnimation: {
      duration: 400,
    },

    breakpoints: {
      "(max-width: 992px)": {
        slides: {
          perView: 2,
          spacing: 16,
        },
      },
      "(max-width: 576px)": {
        slides: {
          perView: 1,
        },
      },
    },
  });

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          <div className="d-flex align-items-center gap-1">
            <button
              onClick={() => instanceRef.current?.prev()}
              className="btn-slider"
            >
              <strong>&lt;</strong>
            </button>

            {loading ? (
              <div className="skeleton">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div className="skeleton-slide" key={index}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <div className="collection-img skeleton-box"></div>
                      </div>
                      <div className="nft_coll_pp">
                        <div className="skeleton-box"></div>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <div className="collection-title">
                          <div className="skeleton-box"></div>
                        </div>
                        <div className="collection-code">
                          <div className="skeleton-box"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div ref={sliderRef} className="keen-slider">
                {collections.map((collection) => (
                  <div className="keen-slider__slide" key={collection.id}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to="/item-details">
                          <img
                            src={collection.nftImage}
                            className="lazy collection-img"
                            alt=""
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to="/author">
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt=""
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4 className="collection-title">
                            {collection.title}
                          </h4>
                        </Link>
                        <span className="collection-code">
                          ERC-{collection.code}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => instanceRef.current?.next()}
              className="btn-slider"
            >
              <strong>&gt;</strong>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
