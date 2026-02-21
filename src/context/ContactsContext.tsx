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
  is_main: boolean
}

interface ContactsContextData {
  contacts: Contact[] | null
  getContacts: () => void //Promise<void>
  createNewContact: (name: string, type: string, value: string) => void //Promise<void>
  updateContact: (id: string, name: string, type: string, value: string) => void //Promise<void>
  deleteContact: (id: string) => void //Promise<void>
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

  const createNewContact = (name: string, type: string, value: string) => {
    console.log('create new contact')
    api
      .post('account/contact/contact', {
        type,
        name,
        value,
      })
      .then((res) => {
        if (res.data.header.success) {
          getContacts()
        }
      })
      .catch((error) => {
        console.log(error)
      })
  }

  const updateContact = (
    id: string,
    name: string,
    type: string,
    value: string,
  ) => {
    api
      .patch(`account/contact/contact/${id}`, {
        name,
        type,
        value,
      })
      .then((res) => {
        console.log(res)
        if (res.data.header.success) {
          getContacts()
        }
      })
  }

  const deleteContact = (id: string) => {
    console.log('delete contact')
    api
      .delete(`account/contact/contact/${id}`)
      .then((res) => {
        if (res.data.header.success) {
          getContacts()
        }
      })
      .catch((error) => {
        console.log(error)
      })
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
