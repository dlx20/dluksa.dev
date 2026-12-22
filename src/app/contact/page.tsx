import ContactForm from '@/components/ContactForm'
import PageSection from '@/components/PageSection'
import React from 'react'

const page = () => {
  return (
    <PageSection className='h-[calc(100svh-4rem)] flex items-center' className2='flex justify-center'>
      <ContactForm className='flex flex-col w-[50%] gap-2' />
    </PageSection>
  )
}

export default page