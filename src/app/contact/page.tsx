import ContactForm from '@/components/ContactForm'
import PageSection from '@/components/PageSection'
import React from 'react'

const page = () => {
  return (
    <main className='w-full bg-surface-base flex flex-1'>
      <PageSection className='flex-2 bg-surface-elevated'>
          <div className='flex flex-col items-center py-10'>
            <div className='box'>
              Open to roles
            </div>
            <h2 className='text-heading font-bold'>Let's Build something <span className='text-accent'>good.</span></h2>
          </div>
      </PageSection>
      <PageSection className='flex flex-3 bg-surface-base' className2='flex justify-center items-center'>
        <ContactForm className=''>

        </ContactForm>
      </PageSection>

    </main>
  )
}

export default page