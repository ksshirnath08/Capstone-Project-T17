# AI-Based Road Inspection & Pothole Mapping System

## 1. Project Overview

The AI-Based Road Inspection & Pothole Mapping System is a proposed project aimed at assisting government authorities and road maintenance departments in monitoring road conditions.

The system will use road inspection videos recorded through smartphones. Computer Vision techniques will be explored to detect visible road defects such as potholes and cracks. The detected information, along with available geographical location data, will be stored and presented through a web-based dashboard.

The main purpose is to provide an affordable and organised approach to collecting and viewing road inspection information using commonly available devices.

## 2. Problem Statement

Road inspection is often carried out through manual observation and reporting. Collecting, maintaining and reviewing road defect information can become difficult when inspections cover multiple roads and locations.

An organised system is required to assist in identifying visible road defects, recording their locations and maintaining inspection information for future reference.

This project proposes a video-based road inspection system that combines Computer Vision, GPS information and web technologies to support this process.

## 3. Project Objectives

- To develop a road inspection system that uses smartphone-recorded videos.
- To explore YOLO-based detection of potholes and cracks.
- To extract selected frames from road videos using OpenCV.
- To associate detected defects with available geographical location information.
- To store inspection and defect information in a database.
- To display detected defects and their details on a web-based dashboard.
- To provide a basic mechanism for maintaining defect and repair status information.

## 4. Proposed Solution

The proposed system will allow authorised field personnel to record road inspection videos using smartphones or upload previously recorded videos.

The backend will process the uploaded videos and extract selected frames. A YOLO-based model will be used to identify visible road defects in those frames.

Geographical information will be collected from available GPS track data. If GPS coordinates and timestamps are visibly displayed in the video, OCR may also be explored as an alternative extraction method.

The detected information and associated location data will be stored in a database. An authorised user will be able to view the available inspection results through a responsive web dashboard.

The system is intended to support road inspection and maintenance planning. Final decisions regarding road conditions and repairs will remain with authorised officials.

## 5. Technologies and Tools

|   Technology  | Intended Purpose |
|---------------|------------------|
| React.js      | Responsive web application |
| Python        | Video processing and AI implementation |
| FastAPI       | Backend API development |
| OpenCV        | Video reading and frame extraction |
| YOLO          | Detection of potholes and cracks |
| ByteTrack     | Tracking detected objects across consecutive frames |
| EasyOCR       | Possible extraction of visible GPS text from video |
| MongoDB       | Storage of inspection and defect information |
| Leaflet       | Interactive map integration |
| OpenStreetMap | Map data and geographical visualisation |

## 6. Proposed System Architecture

The system is planned with the following modules:

1. **Video Collection Module:** Provides an interface for recording or uploading road inspection videos.
2. **Video Processing Module:** Uses OpenCV to read videos and extract selected frames.
3. **Defect Detection Module:** Uses YOLO to identify visible potholes and cracks in extracted frames.
4. **Object Tracking Module:** Uses an object tracking approach such as ByteTrack to associate repeated detections across consecutive frames.
5. **GPS Extraction Module:** Uses available GPS track data or explores OCR extraction when GPS information is visibly present in the video.
6. **Location Matching Module:** Associates defect detection timestamps with corresponding GPS readings.
7. **Database Module:** Stores inspection details and detected defect information.
8. **Web Dashboard Module:** Displays available defect information and geographical locations.

## 7. Working Methodology

The proposed workflow is:

1. An authorised field user records a road inspection video using a smartphone or uploads an existing video.
2. The video and available GPS information are submitted to the backend.
3. OpenCV reads the video and extracts selected frames.
4. YOLO processes the frames to detect visible potholes and cracks.
5. An object tracking algorithm may be used to associate detections of the same visible object across consecutive frames.
6. The GPS module obtains available geographical coordinates and timestamps.
7. The backend matches detection timestamps with corresponding GPS readings.
8. The processed information is stored in MongoDB.
9. The web dashboard retrieves the stored information and displays it on an interactive map.
10. Authorised officials can review inspection information and maintain repair status records.

## 8. GPS Information Collection

The availability of GPS information is important for displaying the approximate geographical location of detected defects.
The project will consider the following approaches:

# 8.1 GPS Track Data

A separate GPS track containing timestamped latitude and longitude values can be collected during video recording. The backend can associate these readings with video detection timestamps.

# 8.2 OCR-Based Extraction

If a video contains a visible GPS overlay showing coordinates and timestamps, an OCR library such as EasyOCR may be used to extract the displayed text.

**Limitation:** Ordinary video files do not necessarily contain GPS coordinates. OCR cannot obtain GPS information if it is neither displayed in the video nor available through another data source.

The device's GPS position may also differ from the exact physical position of a pothole, particularly when the camera is recording defects at a distance.

# 9. Duplicate Detection

A single pothole may appear in multiple consecutive video frames. Saving every detection separately can create duplicate records.

To address this, the project will explore object tracking using ByteTrack along with YOLO. The tracking algorithm can associate detections across consecutive frames using information such as bounding boxes and object movement.

Detections associated with the same tracking ID can be grouped as observations of the same tracked object within a video.

For detections from different inspection videos, a separate comparison mechanism may be required. Possible comparison factors include geographical proximity, defect images and existing inspection information.

Tracking IDs alone cannot identify the same physical pothole across different videos. Cross-video matching will require additional logic and verification.

# 10. Defect Information and Repair Status

The system is intended to maintain basic information about detected defects, such as:

- Defect identification number
- Defect category
- Detection confidence
- Estimated geographical coordinates, when available
- Inspection date and time
- Reference image
- Related inspection information
- Repair status

Authorised officials will be responsible for reviewing defect information and updating repair-related records.

The proposed repair status options may include:

- Pending
- Assigned
- In Progress
- Repaired
- Verification Required
- Closed

The AI model will identify visible road defects. It will not independently confirm that a road has been repaired.

# 11. Expected Outcome

The expected outcome is a working prototype that demonstrates:

- Uploading or collecting road inspection videos.
- Extracting frames from videos.
- Detecting visible road defects using a YOLO-based model.
- Associating detections with available GPS information.
- Storing inspection results.
- Displaying available defect information on a web dashboard.

The final functionality will depend on the accuracy of the detection model, GPS data availability and the results of implementation and testing.

# 12. Limitations

- Detection performance depends on the quality of the video and the trained model.
- Potholes or cracks may not be detected under poor lighting or unsuitable camera angles.
- Reliable geographical mapping requires available and synchronised GPS information.
- GPS coordinates may represent the device position rather than the exact defect position.
- OCR extraction depends on the visibility and readability of GPS text in the video.
- Object tracking may lose track of a defect when it disappears from view or when detections are inconsistent.
- Matching defects across different inspection videos requires additional validation.
- Repair information requires review and updates by authorised personnel.

# 13. Future Scope

Depending on the results of the initial implementation, the system may be extended with:

- A dedicated Android application for road inspection.
- Improved detection of different road damage categories.
- Better geographical location estimation.
- More reliable duplicate identification across inspections.
- Inspection report generation.
- Additional dashboard features for road maintenance departments.

# 14. Team Members

**Department:** Computer Engineering

**Institution:** Government Polytechnic Khamgaon

**Project Team:** Four Members

| Sr. No. | Name | Responsibility |
|---------|------|----------------|
| 1 | Khushi S. Shirnath    | Team Leader |
| 2 | Vaishnavi S. Lahudkar | Team Member |
| 3 | Jidnyasa A. Kharche   | Team Member |
| 4 | Pavan P. Mengade      | Team Member |

---

**Project Status:** Proposed / Under Development

