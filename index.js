import express from "express";

const app = express();
app.use(express.json());

app.post("/", (req, res) => {
  const event = req.body;

  if (event.type === "ADDED_TO_SPACE") {
    let message = "Thank you for adding me to ";
    if (event.space.type === "DM") {
      message += "a DM, " + event.user.displayName + "!";
    } else {
      message += event.space.displayName;
    }
    return res.json({ text: message });
  }

  if (event.type === "REMOVED_FROM_SPACE") {
    console.log("App removed from ", event.space.name);
    return res.sendStatus(200);
  }

  if (event.type === "MESSAGE") {
    const message = event.message;
    if (message.slashCommand) {
      const id = message.slashCommand.commandId;
      switch (id) {
        case 1:
          return res.json(createHelpCard());
        case 2:
          return res.json({ text: "Blocking out your day..." });
        case 3:
          return res.json({ text: "Cancelling all your meetings..." });
        case 4:
          return res.json({ text: "Setting your auto-reply..." });
        default:
          return res.json({ text: "Unknown command." });
      }
    }
  }

  res.sendStatus(200);
});

function createHelpCard() {
  return {
    cardsV2: [
      {
        cardId: "2",
        card: {
          header: {
            title: "OOO app",
            subtitle: "Helping you manage your OOO",
            imageUrl: "https://goo.gle/3SfMkjb",
            imageType: "SQUARE",
          },
          sections: [
            {
              widgets: [
                {
                  decoratedText: {
                    text: "Hi! 👋 I'm here to help you with your out of office tasks.<br><br>Here's a list of commands I understand.",
                    wrapText: true,
                  },
                },
              ],
            },
            {
              widgets: [
                {
                  decoratedText: {
                    text: "<b>/blockDayOut</b>: I will block out your calendar for you.",
                    wrapText: true,
                  },
                },
                {
                  decoratedText: {
                    text: "<b>/cancelAllMeetings</b>: I will cancel all your meetings for the day.",
                    wrapText: true,
                  },
                },
                {
                  decoratedText: {
                    text: "<b>/setAutoReply</b>: Set an out of office auto reply in Gmail.",
                    wrapText: true,
                  },
                },
              ],
            },
          ],
        },
      },
    ],
  };
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Bot listening on port ${PORT}`));
