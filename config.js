export const initialCommentState = {
  username: "John Doe",
  text: "Welcome! You can reply, edit or delete comments.",
  counter: 1,
  parentCounter: 0,
  comments: {
    0: {
      username: "User 1",
      text: "You can reply nested comments.",
      counter: 1,
      parentCounter: 0,
      comments: {
        0: {
          username: "User 2",
          text: "Refresh & see changes persist.",
          counter: 0,
          parentCounter: 0,
          comments: {},
        },
      },
    },
  },
};

const storage = localStorage.getItem("state");

export const initialState = storage
  ? JSON.parse(storage)
  : JSON.parse(JSON.stringify(initialCommentState));