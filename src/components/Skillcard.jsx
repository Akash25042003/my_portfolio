const Skillcard = ({icon,title,description}) => {
  return (
     <div className="col-lg-4 col-md-6 mb-4 tamil">
      <div className="card border-2 skill-card">
        <div className="card-body">
          <h5 className="card-title mt-3 d-flex flex-row justify-content-start align-items-lg-center gap-3">
            <i className={`fs-1 sills_logo ${icon}`}></i>
            <span className="fs-3 text-uppercase" style={{ overflowY: "hidden" }}>{title}</span>
          </h5>
          <p className="card-text skill-heading" style={{ overflowY: "hidden" }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Skillcard