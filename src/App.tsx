import { dummyData } from "./data/todo";

function App() {
  return (
    <main className="py-10  h-screen">
      <h1 className="text-3xl font-bold text-center">Your Todos</h1>

      <div className="max-w-lg mx-auto">
        <div className="space-y-2">
          {dummyData.map((todo) => (
            <p className="text-center text-lg" key={todo.id}>
              {todo.title}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
