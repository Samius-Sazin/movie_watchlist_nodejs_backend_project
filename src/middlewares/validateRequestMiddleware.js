
// if the req.body data is valid then pass to next middleware/controller
// else respond with 400 status and error message
export const validateRequest = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const errorMessages = result.error.issues.map(err => err.message);
            const errors = errorMessages.join(" & ");

            // const formatted = result.error.format();
            // const errors = Object.values(formatted.flat())
            // .flat()
            // .filter(Boolean)
            // .map(err => err._errors)
            // .flat();

            return res.status(400).json({ message: errors });
        }

        next();
    }
}