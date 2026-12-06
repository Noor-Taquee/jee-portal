import "./style.css";

const TopicsLoader = () => {
  return (
    <div id="topics-loader">
      <div className="topic-section">
        <span className="header scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
      </div>
      <div className="topic-section">
        <span className="header scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
        <span className="scanning-loader"></span>
      </div>
    </div>
  );
};

export default TopicsLoader;
