import ContactForm from '@/components/ContactForm'
import PageSection from '@/components/PageSection'
import React from 'react'

const page = () => {
  return (
    <PageSection className='h-[calc(100svh-4rem)] flex items-center' className2='flex justify-center mx-none'>
      <ContactForm className='flex flex-col' />
    </PageSection>
  )
}

export default page