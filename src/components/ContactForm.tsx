import clsx from "clsx"
import Form from "next/form"

type ContactFormProps = {
  className?: string
}

export default function ContactForm({className}: ContactFormProps) {

  const sendMail = () => {

  }

  return (
    <Form action='' className={clsx(className)}>
      <input name="query" placeholder="hello" className="box" />
      <input name="query" placeholder="hello" className="box" />
      <input name="query" placeholder="hello" className="box" />
      <input name="query" placeholder="hello" className="box" />
      <button type="submit">submit</button>
    </Form>
  )
}
