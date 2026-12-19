import "./style.css";

interface Props {
  exam: {
    id: number;
    name: string;
    exam_type: string;
    date: string;
  };
}

const ExamHeader = ({ exam }: Props) => {
  return <div className=""></div>;
};

export default ExamHeader;
