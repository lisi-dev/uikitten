import React ,{useState} from "react";
import * as eva from "@eva-design/eva";
import{
  ApplicationProvider,
  Layout,
  Text,
  Button,
  Input,
  Card,
  CheckBox,
  Toggle,
  List,
  ListItem,
  Avatar,
} from "@ui-kitten/components";
import { ScrollView , View , StyleSheet } from "react-native";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("React Native");
  const [modalVisible, setModalVisible] = useState(false);
  const [progress, setProgress] = useState(60);

  const students = [
    { id: 1, name: "Ardit", course: "React Native"},
    { id: 2, name: "Sara", course: "JavaScript"},
    { id: 3, name: "Dren", course: "Python"},
  ];

  const renderStudentItem = ({item}) => (
    <ListItem
      title={item.name}
      description={item.course}
      accessoryLeft={()=>(
        <Avatar
          size="medium"
          source={{ uri: "https://depositphotos.com/photos/isolated-young-person.html"}}
        />
      )}
    />
  );

  return (
    <ApplicationProvider {...eva} theme={darkMode ? eva.dark : eva.light}>
      <Layout style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text category="h4" style={styles.mainTitle}>
            UI Kitten Demo App
          </Text>

          <Toggle
          checked={darkMode}
          onChange={setDarkMode}
          style={styles.spaceBottom}
          >
            {darkMode ? "Dark Mode Aktiv" : "Light Mode Aktiv"}
          </Toggle>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              1. Input components
            </Text>

            <Input
            label="Emri"
            placeholder="Shkruaj emrin"
            value={name}
            onChangeText={setName}
            style={styles.spaceBottom}
            />

            <Input
            label="Email"
            placeholder="Shkruaj email"
            value={email}
            onChangeText={setEmail}
            style={styles.spaceBottom}
            />

            <Text appearance="hint">
              Vlera e emrit: {name || "Asgje ende"}
            </Text>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              2. CheckBox
            </Text>

            <CheckBox
              checked={accepted}
              onChange={setAccepted}
              style={styles.spaceBottom}
            >
              Pranoj kushtet
            </CheckBox>

            <Text appearance="hint">
              Statusi: {accepted ? "I pranuar" : "Jo i pranuar"}
            </Text>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              3. Zgjidhja e Kursit
            </Text>

            <Button
            style={styles.button}
            onPress={() => setSelectedCourse("React Native")}
            >
              React Native
            </Button>

            <Button
            style={styles.button}
            appearance="outline"
            status="danger"
            onPress={() => setSelectedCourse("JavaScript")}
            >
              JavaScript
            </Button>

            <Button
            style={styles.button}
            status="success"
            appearance="outline"
            onPress={() => setSelectedCourse("Python")}
            >
              Python
            </Button>

            <Text appearance="hint">Kursi i zgjedhur: {selectedCourse}</Text>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              4. Buttons
            </Text>

            <View style={styles.buttonGroup}>
              <Button
                size="small"
                style={styles.button}
                onPress={()=> alert("Butoni small u klikua")}
              >
                Small
              </Button>

              <Button
                status="success"
                style={styles.button}
                onPress={()=> alert("Success")}
              >
                Success
              </Button>

              <Button
                status="danger"
                style={styles.button}
                onPress={()=> alert("Outline button")}
              >
                Outline
              </Button>
              
            </View>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              5. Modal i thjeshte
            </Text>

            <Button onPress={() => setModalVisible(!modalVisible)}>
              {modalVisible ? "Mbylle Modalin" : "Hape Modalin"}
            </Button>

            {modalVisible && (
              <View style={styles.fakeModal}>
                <Text category="h6" style={styles.spaceBottom}>
                  Ky eshte nje modal i thjeshte
                </Text>
                <Text category="h6" style={styles.spaceBottom}>
                  Ky menyre eshte me stabile ne kete shembull.
                </Text>
                <Button size="small" onPress={()=> setModalVisible(false)}>
                  Mbylle
                </Button>
              </View>
            )}
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              6. Progress Bar
            </Text>

            <Text>Progresi i kursit: {progress}%</Text>

            <View style={styles.progressContainer}>
              <View style={[styles.progressFill, {width: `${progress}`}]}/>
            </View>

            <View style={{marginTop: 12}}>
              <Button
                size="small"
                onPress={() => setProgress((prev)=>Math.min(prev + 10, 100))}
              >
                Rrite progresin
              </Button>
            </View>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              7. List Component
            </Text>

            <List
            data={students}
            renderItem={renderStudentItem}
            style={{maxHeight: 220}}
            />
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              8. Data Preview 
            </Text>

            <Text>Emri: { name || "-" }</Text>
            <Text>Email: { email || "-" }</Text>
            <Text>Kursi: { selectedCourse || "-" }</Text>
            <Text>Pranoi kushtet: { accepted ? "Po" : "Jo" }</Text>
          </Card>
        </ScrollView>
      </Layout>
    </ApplicationProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  mainTitle: {
    textAlign: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  spaceBottom: {
    marginBottom: 12,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 10,
  },
  card:{ 
    marginBottom: 16,
  },
  spaceBottom: {
    marginBottom: 12,
  },
  buttonGroup: {
    gap:10
  },
  fakeModal: {
    marginTop: 15,
    padding:16,
    borderWidth: 1,
    borderColor: "#D6D6D6",
    borderRadius: 8,
    backgroundColor: "#F7F9FC"
  },
  progressContainer:{
    height:12,
    backgroundColor: "#E4E9F2",
    borderRadius: 6,
    overflow: "hidden",
    marginTop: 10,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#3366FF",
    borderRadius: 6,
  },
});