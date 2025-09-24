import Subscriber from "./Subscriber";
import Publisher from "./Publisher";

const sudhakar = new Subscriber("sudhakar");

const publisher = new Publisher();

publisher.subscribe(sudhakar);

publisher.notify();
