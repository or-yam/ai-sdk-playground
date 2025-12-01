import { UIDataTypes, UIMessage } from "ai";
import { Tools } from "../app/api/chat/tools/tools";

export type ChatMessage = UIMessage<never, UIDataTypes, Tools>;

export type ChatMessagePart = ChatMessage["parts"][number];
