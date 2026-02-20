import { useContext, useEffect } from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'

import { ContactsContext } from '../src/context/ContactsContext'

export function Crud() {
  const { contacts, getContacts } = useContext(ContactsContext)

  useEffect(() => {
    getContacts()
  }, [])

  console.log('[CONTACTS SCREEN - Context Contacts] ~ ', contacts)

  return (
    <View>
      <View style={styles.header}>
        <Text>Contatos</Text>
        <Button
          title="Novo contato"
          onPress={() => console.log('Cadastrar novo contato')}
        />
      </View>
      <View style={styles.container}>
        {contacts ? (
          contacts.map((contact) => (
            <View style={styles.contactCard}>
              <Text>Id: {contact.id}</Text>
              <Text>Nome: {contact.name}</Text>
              <Text>Tipo: {contact.type}</Text>
              <Text>{contact.value}</Text>
              <Button
                title="Apagar contato"
                onPress={() => console.log('apagar contato ', contact.id)}
              />
              <Button
                title="Editar contato"
                onPress={() => console.log('Editar contato ', contact.id)}
              />
            </View>
          ))
        ) : (
          <Text>Não há contatos cadastrados</Text>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
  },
  container: {
    gap: 10,
  },
  contactCard: {
    borderWidth: 2,
    alignItems: 'center',
  },
})
