export function Contact() {
    return (
        <>
            <label>
                Your name *<input required name="name" autoComplete="name" />
            </label>
            <label>
                Your email *<input type="email" required name="email" autoComplete="email" />
            </label>
        </>
    );
}
