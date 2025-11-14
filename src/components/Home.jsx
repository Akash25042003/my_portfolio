import photo from "../assets/photo.jpg";

const Home = () => {

  const name_text = "I am Akash";
  const role_text = "Full stack developer";
  const description_text = "Passionate about creating responsive and dynamic websites that deliver a seamless user experience.";

  const role_style = { color: "#ff6f61", fontWeight: 700 };

  const image_src = photo;
  const image_alt = "myphoto";
  const image_classes = "img-fluid img-thumbnail mypic uppic";

  return (
    <section
      id="section_one"
      className="container-fluid bg-dark d-flex justify-content-around align-items-center text-light flex-wrap-reverse p-3 row section1"
    >
      <div className="col-lg-6 col-md-10 col-sm-9 col-12 d-flex flex-column justify-content-center gap-3 p-3 h-50">
        <div className="akash">{name_text}</div>
        <div className="web" style={role_style}>
          {role_text}
        </div>
        <div className="webdes">
          {description_text}
        </div>
      </div>

      <div className="col-lg-4 col-md-4 col-sm-6 col-10 my-3 d-flex justify-content-center">
        <img
          src={image_src}
          className={image_classes}
          alt={image_alt}
        />
      </div>
    </section>
  );
};

export default Home;
