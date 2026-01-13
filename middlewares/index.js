export const keyCheck = (req, res, next) => {
  const key = req.query.key;
  if (key !== "1234xyz") {
    res.status(401).json({ message: "Unauthorized access" });
    return;
  }
  next();
};

let attempts = 0;
export const attemptsCount = (req, res, next) => {
  if (attempts >= 3) {
    res.json({ message: "Too many attempts" });
    return;
  }
  attempts++;
	req.attempts = attempts;
  next();
};
