import { createContext, useState, ReactNode, useEffect } from 'react'
import api from '../services/api'

interface ContactsContextProviderProps {
  children: ReactNode
}

interface Contact {
  id: string
  type: string
  name: string
  value: string
}

interface ContactsContextData {
  contacts: Contact[] | null
  getContacts: () => void //Promise<void>
  createNewContact: () => void //Promise<void>
  updateContact: () => void //Promise<void>
  deleteContact: () => void //Promise<void>
}

export const ContactsContext = createContext({} as ContactsContextData)

export function ContactsContextProvider({
  children,
}: ContactsContextProviderProps) {
  const [contacts, setContacts] = useState<Contact[] | null>(null)

  const getContacts = () => {
    console.log('get contacts')
    api
      .post('account/contact/contacts', {
        pagination: {
          limit: 0,
        },
      })
      .then((res) => {
        if (res.data.header.success) {
          const { elements } = res.data.body.contact
          // console.log('[CONTEXT - GetContacts] ~ ', elements)
          setContacts(
            elements.map((element: any) => {
              const { id, type, name, value } = element
              return { id, type, name, value }
            }),
          )
        }
      })
      .catch((error) => {
        console.log('[ERRO_CONTEXT - GetContacts] ~ ', error)
      })
  }

  const createNewContact = () => {
    console.log('create new contact')
  }

  const updateContact = () => {
    console.log('update contact')
  }

  const deleteContact = () => {
    console.log('delete contact')
  }

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        getContacts,
        createNewContact,
        updateContact,
        deleteContact,
      }}
    >
      {children}
    </ContactsContext.Provider>
  )
}
