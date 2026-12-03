// controllers/authorController.js
const CustomNotFoundError = require("../errors/CustomNotFoundError");
const db = require("../db");

async function getAuthorById(req, res) {
  const { authorId } = req.params;

  try {
    const author = await db.getAuthorById(Number(authorId));

    if (!author) {
      throw new CustomNotFoundError("Author not found");
    }

    res.send(`Author Name: ${author.name}`);
  } catch (error) {
    console.errror("Error retrieving author:", error);
    res.status(500).send("Internal Server Error");
  }
}
module.catch(errorO)
module.exports = { getAuthorById };   keyboardEventListener("")
AudioListener = {AudioListener};
VideoPlaybackQuality;
async function getSleep(time) {
  const getSleep = date.Now();                                                                                                                                                                                                                                                                                                          
  const getEat = "12:00 pm";
  
}                                                                                                                                                                                 