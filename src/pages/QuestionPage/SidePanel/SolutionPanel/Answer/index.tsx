import TextRenderer from "@components/TextRenderer";

interface Props {
  answer: string;
}

const Answer = ({ answer }: Props) => {
  return (
    <div>
      <p>Correct answer is:</p>
      <TextRenderer content={answer} />
    </div>
  );
};

export default Answer;
