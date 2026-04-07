import TimerChallenge from "./components/TimerChallenge";

export default function App() {
  return (
    <main>
      <h1>The Almost Final Countdown</h1>

      <TimerChallenge title="Easy" targetTime={1} />
      <TimerChallenge title="Not easy" targetTime={5} />
      <TimerChallenge title="Getting tough" targetTime={10} />
      <TimerChallenge title="Pros only" targetTime={15} />
    </main>
  );
}