import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ChatThreadPage() {
  return (
    <PagePlaceholder
      title="Chat"
      owner="Joseph"
      requirements={["FR-18 Send and read messages", "FR-21 Mark item Returned, which locks the chat", "FR-23 Report a message"]}
      notes="Locked chats are read-only."
    />
  );
}
