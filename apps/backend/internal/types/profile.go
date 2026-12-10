package types

type CustomerProfileResponse struct {
	ID           string     `json:"id"`
	Name         string     `json:"name"`
	HospitalName string     `json:"hospitalName"`
	Dimensions   Dimensions `json:"dimensions"`
}

type Dimensions struct {
	Overview  OverviewDimension  `json:"overview"`
	Personnel PersonnelDimension `json:"personnel"`
	Business  BusinessDimension  `json:"business"`
	Equipment EquipmentDimension `json:"equipment"`
	TAT       TATDimension       `json:"tat"`
	Manager   ManagerDimension   `json:"manager"`
}

type OverviewDimension struct {
	Title          string `json:"title"`
	Subtitle       string `json:"subtitle"`
	AccountManager string `json:"accountManager"`
	Date           string `json:"date"`
}

type PersonnelDimension struct {
	Title        string        `json:"title"`
	Badge        string        `json:"badge"`
	Director     PersonnelCard `json:"director"`
	Leaders      []LeaderCard  `json:"leaders"`
	Coordination string        `json:"coordination"`
	Footnote     string        `json:"footnote"`
}

type PersonnelCard struct {
	Name        string   `json:"name"`
	Role        string   `json:"role"`
	Headline    string   `json:"headline"`
	Description string   `json:"description"`
	Tags        []string `json:"tags"`
}

type LeaderCard struct {
	PersonnelCard
	Theme string `json:"theme"`
}

type BusinessDimension struct {
	Title         string          `json:"title"`
	Badge         string          `json:"badge"`
	Volume        VolumeBlock     `json:"volume"`
	Projects      []ProjectBlock  `json:"projects"`
	MindrayMatrix MindrayMatrix   `json:"mindrayMatrix"`
	Competitors   CompetitorBlock `json:"competitors"`
	Labels        BusinessLabels  `json:"labels,omitempty"`
}

type BusinessLabels struct {
	VolumeIndex      string `json:"volumeIndex,omitempty"`
	VolumeTitle      string `json:"volumeTitle,omitempty"`
	VolumePrefix     string `json:"volumePrefix,omitempty"`
	ProjectsIndex    string `json:"projectsIndex,omitempty"`
	ProjectsTitle    string `json:"projectsTitle,omitempty"`
	MatrixIndex      string `json:"matrixIndex,omitempty"`
	MatrixTitle      string `json:"matrixTitle,omitempty"`
	CompetitorsIndex string `json:"competitorsIndex,omitempty"`
	CompetitorsTitle string `json:"competitorsTitle,omitempty"`
	FocusLabel       string `json:"focusLabel,omitempty"`
}

type VolumeBlock struct {
	Unit        string       `json:"unit"`
	Items       []VolumeItem `json:"items"`
	Observation string       `json:"observation"`
	Opportunity string       `json:"opportunity"`
}

type VolumeItem struct {
	Label string `json:"label"`
	Value int    `json:"value"`
	Color string `json:"color"`
}

type ProjectBlock struct {
	Category string   `json:"category"`
	Theme    string   `json:"theme"`
	Lines    []string `json:"lines"`
}

type MindrayMatrix struct {
	Note  string       `json:"note"`
	Items []MatrixItem `json:"items"`
}

type MatrixItem struct {
	Label string `json:"label"`
	Text  string `json:"text"`
}

type CompetitorBlock struct {
	Focus string           `json:"focus"`
	Items []CompetitorItem `json:"items"`
}

type CompetitorItem struct {
	Category  string `json:"category"`
	Highlight bool   `json:"highlight,omitempty"`
	Brand     string `json:"brand"`
	Model     string `json:"model"`
}

type EquipmentDimension struct {
	Title      string           `json:"title"`
	Badge      string           `json:"badge"`
	Summary    []EquipmentStat  `json:"summary"`
	Activation ActivationStat   `json:"activation"`
	Models     []EquipmentModel `json:"models"`
	Locations  []LocationStat   `json:"locations"`
	StatusNote string           `json:"statusNote"`
	Profile    string           `json:"profile"`
	Footnote   string           `json:"footnote"`
	Labels     EquipmentLabels  `json:"labels,omitempty"`
}

type EquipmentLabels struct {
	ActivationTitle string `json:"activationTitle,omitempty"`
	InUseLabel      string `json:"inUseLabel,omitempty"`
	IdleLabel       string `json:"idleLabel,omitempty"`
	ModelsIndex     string `json:"modelsIndex,omitempty"`
	ModelsTitle     string `json:"modelsTitle,omitempty"`
	LocationsIndex  string `json:"locationsIndex,omitempty"`
	LocationsTitle  string `json:"locationsTitle,omitempty"`
	StatusTitle     string `json:"statusTitle,omitempty"`
}

type EquipmentStat struct {
	Label   string `json:"label"`
	Count   int    `json:"count"`
	Percent string `json:"percent"`
	Theme   string `json:"theme"`
}

type ActivationStat struct {
	InUse int `json:"inUse"`
	Idle  int `json:"idle"`
}

type EquipmentModel struct {
	Category string `json:"category"`
	Count    string `json:"count"`
	Theme    string `json:"theme"`
	Text     string `json:"text"`
}

type LocationStat struct {
	Name   string `json:"name"`
	Count  int    `json:"count"`
	Suffix string `json:"suffix,omitempty"`
}

type TATDimension struct {
	Title        string        `json:"title"`
	Badge        string        `json:"badge"`
	Problem      TATProblem    `json:"problem"`
	Problems     []TATProblem  `json:"problems,omitempty"`
	Causes       []TATCause    `json:"causes"`
	CoreConflict string        `json:"coreConflict"`
	Measures     []TATMeasure  `json:"measures"`
	Progress     []TATProgress `json:"progress"`
	Path         string        `json:"path"`
	Footnote     string        `json:"footnote"`
	Labels       TATLabels     `json:"labels,omitempty"`
}

// SyncProblems keeps legacy Problem mirrored with Problems[0].
// Older JSON only has Problem; newer payloads may send Problems.
func (t *TATDimension) SyncProblems() {
	if len(t.Problems) > 0 {
		for i := range t.Problems {
			if t.Problems[i].Tags == nil {
				t.Problems[i].Tags = []string{}
			}
		}
		t.Problem = t.Problems[0]
		return
	}
	if t.Problem.Tags == nil {
		t.Problem.Tags = []string{}
	}
	t.Problems = []TATProblem{t.Problem}
}

type TATLabels struct {
	ProblemIndex  string `json:"problemIndex,omitempty"`
	ProblemTitle  string `json:"problemTitle,omitempty"`
	CausesIndex   string `json:"causesIndex,omitempty"`
	CausesTitle   string `json:"causesTitle,omitempty"`
	MeasuresIndex string `json:"measuresIndex,omitempty"`
	MeasuresTitle string `json:"measuresTitle,omitempty"`
	ProgressIndex string `json:"progressIndex,omitempty"`
	ProgressTitle string `json:"progressTitle,omitempty"`
}

type TATProblem struct {
	Headline string   `json:"headline"`
	Detail   string   `json:"detail"`
	Tags     []string `json:"tags"`
}

type TATCause struct {
	Index int    `json:"index"`
	Title string `json:"title"`
	Text  string `json:"text"`
	Theme string `json:"theme"`
}

type TATMeasure struct {
	ID    string `json:"id"`
	Title string `json:"title"`
	Text  string `json:"text"`
	Theme string `json:"theme"`
}

type TATProgress struct {
	Status string `json:"status"`
	Theme  string `json:"theme"`
	Text   string `json:"text"`
}

type ManagerDimension struct {
	Name           string              `json:"name"`
	Subtitle       string              `json:"subtitle"`
	Career         []CareerItem        `json:"career"`
	Management     []ManagementItem    `json:"management"`
	Delivery       DeliveryBlock       `json:"delivery"`
	Qualifications QualificationsBlock `json:"qualifications"`
	Profile        string              `json:"profile"`
	Footnote       string              `json:"footnote"`
}

type CareerItem struct {
	Period   string `json:"period"`
	Title    string `json:"title"`
	Subtitle string `json:"subtitle"`
	Theme    string `json:"theme"`
}

type ManagementItem struct {
	Index string `json:"index"`
	Title string `json:"title"`
	Text  string `json:"text"`
	Theme string `json:"theme"`
}

type DeliveryBlock struct {
	Highlight string   `json:"highlight"`
	Label     string   `json:"label"`
	Hospitals []string `json:"hospitals"`
	Keywords  string   `json:"keywords"`
}

type QualificationsBlock struct {
	Service       string `json:"service"`
	Certification string `json:"certification"`
	Honors        string `json:"honors"`
}
