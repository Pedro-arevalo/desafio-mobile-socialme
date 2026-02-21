import { useContext, useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons' // instale se não tiver: expo install @expo/vector-icons

import { ContactsContext } from '../src/context/ContactsContext'

interface Contact {
  id: string
  name: string
  type: string
  value: string
}

export function Contacts() {
  const {
    contacts,
    getContacts,
    deleteContact,
    createNewContact,
    updateContact,
  } = useContext(ContactsContext)

  const [contactName, setContactName] = useState('')
  const [contactType, setContactType] = useState<'EMAIL' | 'TELEFONE'>('EMAIL')
  const [contactValue, setContactValue] = useState('')
  const [loading, setLoading] = useState(false)

  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      await getContacts()
      setLoading(false)
    }
    load()
  }, [])

  const handleCreate = async () => {
    if (!contactName || !contactValue) return
    setLoading(true)
    await createNewContact(contactName, contactType, contactValue)
    setContactName('')
    setContactValue('')
    setLoading(false)
  }

  console.log('[CONTACTS SCREEN - Editing Contact] ~ ', editingContact)

  return (
    <ScrollView style={styles.container}>
      {/* Header - Formulário de novo contato */}
      <View style={styles.header}>
        <Text style={styles.title}>Adicionar Contato</Text>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Ionicons name="person-outline" size={20} color="#555" />
            <TextInput
              style={styles.input}
              placeholder="Nome do contato"
              value={contactName}
              onChangeText={setContactName}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Ionicons name="swap-horizontal-outline" size={20} color="#555" />
            <TouchableOpacity
              style={styles.typeSelector}
              onPress={() =>
                setContactType(contactType === 'EMAIL' ? 'TELEFONE' : 'EMAIL')
              }
            >
              <Text style={styles.typeText}>
                {contactType === 'EMAIL' ? 'E-mail' : 'Telefone'}
              </Text>
              <Ionicons name="chevron-down" size={16} color="#555" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Ionicons
              name={contactType === 'EMAIL' ? 'mail-outline' : 'call-outline'}
              size={20}
              color="#555"
            />
            <TextInput
              style={styles.input}
              placeholder={
                contactType === 'EMAIL'
                  ? 'exemplo@email.com'
                  : '(95) 99999-9999'
              }
              value={contactValue}
              onChangeText={setContactValue}
              keyboardType={
                contactType === 'EMAIL' ? 'email-address' : 'phone-pad'
              }
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity
            style={[styles.addButton, loading && styles.disabledButton]}
            onPress={handleCreate}
            disabled={loading}
          >
            <Ionicons name="add-circle-outline" size={20} color="white" />
            <Text style={styles.addButtonText}>Adicionar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Lista de contatos */}
      <View style={styles.listSection}>
        <Text style={styles.listTitle}>Meus Contatos</Text>
        {contacts &&
          contacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <View style={styles.cardHeader}>
                <Ionicons
                  name={contact.type === 'EMAIL' ? 'mail' : 'call'}
                  size={24}
                  color={contact.type === 'EMAIL' ? '#007AFF' : '#34C759'}
                />
                <Text style={styles.contactName}>{contact.name}</Text>
              </View>

              <Text style={styles.contactValue}>{contact.value}</Text>
              <Text style={styles.contactType}>
                {contact.type === 'EMAIL' ? 'E-mail' : 'Telefone'}
              </Text>

              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    const { id, name, type, value } = contact
                    setEditingContact({ id, name, type, value })
                  }}
                >
                  <Ionicons name="pencil" size={20} color="#007AFF" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => deleteContact(contact.id)}
                >
                  <Ionicons name="trash-outline" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
      </View>
      <Modal
        visible={!!editingContact}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setEditingContact(null)}
      >
        {editingContact && (
          <View style={styles.modalContent}>
            <View style={styles.titleGroup}>
              <Text style={styles.modalTitle}>Editar Contato</Text>
              <Text style={styles.contactId}>(Id: {editingContact.id})</Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Ionicons name="person-outline" size={20} color="#555" />
                <TextInput
                  style={styles.input}
                  placeholder="Nome do contato"
                  value={editingContact.name}
                  onChangeText={(text) => {
                    setEditingContact({
                      ...editingContact,
                      name: text,
                    })
                  }}
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.inputGroup}>
                <Ionicons
                  name="swap-horizontal-outline"
                  size={20}
                  color="#555"
                />
                <TouchableOpacity
                  style={styles.typeSelector}
                  onPress={() =>
                    setEditingContact(
                      {
                        ...editingContact,
                        type:
                          editingContact.type === 'EMAIL'
                            ? 'TELEFONE'
                            : 'EMAIL',
                        value: '',
                      }, // contactType === 'EMAIL' ? 'TELEFONE' : 'EMAIL',
                    )
                  }
                >
                  <Text style={styles.typeText}>
                    {editingContact.type === 'EMAIL' ? 'E-mail' : 'Telefone'}
                  </Text>
                  <Ionicons name="chevron-down" size={16} color="#555" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Ionicons
                  name={
                    editingContact.type === 'EMAIL'
                      ? 'mail-outline'
                      : 'call-outline'
                  }
                  size={20}
                  color="#555"
                />
                <TextInput
                  style={styles.input}
                  placeholder={
                    editingContact.type === 'EMAIL'
                      ? 'exemplo@email.com'
                      : '(95) 99999-9999'
                  }
                  value={editingContact.value}
                  onChangeText={(text) => {
                    setEditingContact({
                      ...editingContact,
                      value: text,
                    })
                  }}
                  keyboardType={
                    editingContact.type === 'EMAIL'
                      ? 'email-address'
                      : 'phone-pad'
                  }
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditingContact(null)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={async () => {
                  if (editingContact) {
                    const { id, name, type, value } = editingContact
                    await updateContact(id, name, type, value)
                    setEditingContact(null)
                  }
                }}
              >
                <Text style={styles.saveText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  form: {
    gap: 12,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#222',
  },
  typeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  typeText: {
    fontSize: 16,
    color: '#007AFF',
    marginRight: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  disabledButton: {
    backgroundColor: '#a0c4ff',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  listSection: {
    padding: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
    marginBottom: 12,
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
    marginLeft: 12,
  },
  contactValue: {
    fontSize: 15,
    color: '#444',
    marginBottom: 4,
  },
  contactType: {
    fontSize: 13,
    color: '#777',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  actionButton: {
    padding: 8,
    marginLeft: 12,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#777',
    marginTop: 40,
  },

  modalContent: {
    marginTop: 'auto',
    marginBottom: 'auto',
    marginRight: 8,
    marginLeft: 8,
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },

  titleGroup: {
    alignItems: 'center',
    gap: 2,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },

  contactId: {
    marginBottom: 16,
    fontWeight: 500,
    color: '#555',
  },

  inputIcon: {
    marginRight: 12,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  cancelText: {
    color: '#555',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 8,
  },
  saveText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})
