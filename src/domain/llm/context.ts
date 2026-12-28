export interface ItemContent {
	readonly type: string
}

export interface InputText extends ItemContent {
	readonly type: "input_text"
	readonly text: string
}

export interface OutputText extends ItemContent {
	readonly type: "output_text"
	readonly text: string
}

export interface SummaryText {
	readonly type: "summary_text"
	readonly text: string
}

export interface ReasoningItem {
	readonly type: "reasoning"
	readonly content?: InputText
	readonly encryptedContent?: string
	readonly summary: SummaryText[]
}

export interface MessageItem {
	readonly type: "user_message" | "system_message" | "developer_message" | "model_message"
	readonly text: string
}

export interface DeveloperMessageItem extends MessageItem {
	readonly type: "developer_message"
	readonly text: string
}

export interface SystemMessageItem extends MessageItem {
	readonly type: "system_message"
	readonly text: string
}

export interface UserMessageItem extends MessageItem {
	readonly type: "user_message"
	readonly text: string
}

export interface ModelMessageItem extends MessageItem {
	readonly type: "model_message"
	readonly text: string
}

export interface ToolCallItem {
	readonly type: "tool_call"
	readonly requestId: string
	readonly name: string
	readonly args: string
	// Gemini signs its tool calls and rejects a call that comes back without its signature.
	readonly thoughtSignature?: string
}

export interface ToolCallResultItem {
	readonly type: "tool_call_result"
	readonly requestId: string
	readonly result: InputText
}

export type ContextItem = MessageItem | ReasoningItem | ToolCallItem | ToolCallResultItem

export type ModelOutputItem = ModelMessageItem | ToolCallItem | ReasoningItem

export type Context = {
	readonly items: ContextItem[]
}
