import express, { Router } from "express";
import { getAllMessage, handlestoremessage } from "../controller/messagecontroller.js";

export const MessageRouter = Router();

MessageRouter.post("/" , getAllMessage )
MessageRouter.patch("/message" , handlestoremessage);