function isValidUsername(username) {
  return (
    typeof username === "string" &&
    username.trim().length > 0 &&
    username.trim().length <= 30
  );
}

function isValidRoomName(roomName) {
  return (
    typeof roomName === "string" &&
    roomName.trim().length > 0 &&
    roomName.trim().length <= 50
  );
}

function isValidMessageText(text) {
  return (
    typeof text === "string" &&
    text.trim().length > 0 &&
    text.trim().length <= 2000
  );
}

module.exports = {
  isValidUsername,
  isValidRoomName,
  isValidMessageText
};