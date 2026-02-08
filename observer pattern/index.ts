import { Order } from "./publisher";
import {
  AnalyticsSubscriber,
  DBSubscriber,
  EmailSubscriber,
  MessageSubscriber,
} from "./subscribers";

const OrderService = new Order();

OrderService.attach(new EmailSubscriber());
OrderService.attach(new MessageSubscriber());
OrderService.attach(new AnalyticsSubscriber());
OrderService.attach(new DBSubscriber());

OrderService.OrderTake("839839");
