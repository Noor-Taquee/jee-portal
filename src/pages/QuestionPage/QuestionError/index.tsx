interface Props {
  retry: () => void;
  isRetrying: boolean;
}

export default function QuestionError({ retry, isRetrying }: Props) {
  return (
    <div>
      <p>An error occured</p>
      <button
        onClick={retry}
        disabled={isRetrying}
      >
        <span>Retry</span>
      </button>
    </div>
  );
}
