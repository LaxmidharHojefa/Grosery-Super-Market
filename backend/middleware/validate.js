const validate = (schema) => async (req, res, next) => {
  try {
    const parsedData = await schema.parseAsync(req.body);
    req.body = parsedData;
    next();
  } catch (error) {
    const message = error.issues?.[0]?.message || "Validation failed";
    res.status(400).json({ success: false, message });
  }
};

module.exports = validate;
