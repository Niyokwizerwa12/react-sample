class Car {
  name: string;
  model: string;
  year: number;
  constructor(name: string, model: string, year: number) {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    ((this.name = name), (this.model = model), (this.year = year));
  }
}

const classCar = new Car("Toyota", "Corolla", 2020);

export default function ClassComponent() {
  return (
    <div>
      <h2>{classCar.name}</h2>
      <p>Model: {classCar.model}</p>
      <p>Year: {classCar.year}</p>
    </div>
  );
}
