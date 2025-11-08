function SessionNotes({ notes, setNotes }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Session Notes</h2>
      <p className="text-gray-600 mb-4">
        What are you working on? (Optional - helps the AI provide better feedback)
      </p>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="e.g., Writing blog post, Studying React, Working on project..."
        className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
      />
    </div>
  );
}

export default SessionNotes;
