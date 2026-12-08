import sys 

from PySide6.QtWidgets import QApplication, QDialog, QMainWindow, QPushButton, QDialog, QDialogButtonBox, QLabel, QVBoxLayout
from PySide6.QtCore import QSize, Qt

class MainWindow(QMainWindow): 
    def __init__(self):
        super().__init__()

        # title of my app hehe
        self.setWindowTitle("Pomodoro Timer")

        # initial window dimensions
        self.resize(800, 700)
 
        # minimum window dimensions
        self.setMinimumSize(400, 500)

        #buttons for the timer 
        #start timer
        start_button = QPushButton("Start")
        start_button.clicked.connect(self.start_timer)

        #pause timer
        pause_button = QPushButton("Pause")
        pause_button.clicked.connect(self.pause_timer)

        #stop timer
        stop_button = QPushButton("Stop")
        stop_button.clicked.connect(self.stop_timer)

    def start_timer(self):

    def pause_timer(self):

    def stop_timer(self):

    def rest_state(self):


app = QApplication(sys.argv)
window = MainWindow()
window.show()
app.exec()