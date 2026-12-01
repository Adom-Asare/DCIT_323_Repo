import PagePlaceholder from '../../components/ui/PagePlaceholder';

export default function ChatListPage() {
  return (
    <PagePlaceholder
      title="Chats"
      owner="Joseph"
      requirements={["FR-18 One-to-one chats per item", "FR-20 Chat list with unread counts"]}
      notes="Use getChatsForUser."
    />
  );
}
